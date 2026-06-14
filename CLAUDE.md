# TestTask — Posts & Favourites (React Native)

> Conventions and architecture notes for this codebase: arrow functions, no comments, no magic
> strings, no inline hex, component-folder layout, animations in hooks.

---

## 1. Goal

A small iOS + Android app showing a list of posts. Each post opens on a details screen and can be
toggled as favourite. Favourited posts are visually highlighted and float to the top of the list.
Data and favourites survive app restarts and are **never re-fetched**.

---

## 2. Tech stack (fixed)

- **React Native** `0.86.x` (bare, **not Expo** — never add `expo-*` packages)
- **TypeScript**, `strict: true`
- **React Navigation v7** — `@react-navigation/native` + `@react-navigation/native-stack`
  (+ `react-native-screens`, `react-native-safe-area-context`)
- **State**: Redux Toolkit (`@reduxjs/toolkit`, `react-redux`) — slices, `createEntityAdapter`,
  `createAsyncThunk`, memoized selectors (`createSelector`)
- **Persistence**: `react-native-mmkv` wrapped as a `redux-persist` storage adapter
- **Images data**: `@faker-js/faker` (deterministic, seeded per post id)
- **Image rendering/cache**: `@d11/react-native-fast-image` (maintained FastImage fork)
- **Package manager**: **yarn**
- **Tests**: Jest + `@testing-library/react-native`
- **Path aliases**: `@/*` → `src/*` (tsconfig `paths` + `babel-plugin-module-resolver`)

Do not introduce additional libraries without a clear need; prefer the stack above.

---

## 3. Architecture

Feature-based clean architecture. Strict separation of **UI / logic / state**.

```
src/
  app/
    store.ts              # configureStore + redux-persist setup
    rootReducer.ts
    hooks.ts              # typed useAppDispatch / useAppSelector
  navigation/
    RootNavigator.tsx
    routes.ts             # ROUTES const object + RootStackParamList
  features/
    posts/
      api/
        postsApi.ts       # single GET /posts, response typing
      model/
        postsSlice.ts     # entity adapter, status, revealCount
        favouritesSlice.ts# ordered favourite ids (LIFO)
        selectors.ts      # memoized: visible sorted posts, isFavourite, byId
        sort.ts           # PURE: favourites-on-top ordering
        images.ts         # PURE: seeded faker URL builder (32 + 300)
      ui/
        PostsScreen/      # index.tsx, usePostsScreen.ts, styles.ts
        DetailsScreen/    # index.tsx, useDetailsScreen.ts, styles.ts
        PostCard/         # index.tsx, styles.ts
        FavouriteButton/  # index.tsx, styles.ts
  shared/
    ui/
      ProgressiveImage/   # index.tsx, useProgressiveImage.ts, styles.ts
      Spinner/  ErrorView/  EmptyView/
    storage/
      mmkv.ts             # MMKV instance + redux-persist storage adapter
    theme/
      colors.ts  spacing.ts  typography.ts  radii.ts
  constants/
    config.ts             # API_BASE, page sizes, image sizes
  types/
    post.ts               # Post (API) + EnrichedPost (domain)
```

**Layer rules**
- `ui/` = presentation only (JSX). No fetching, no business logic, no derivations inline in JSX.
- Logic, derivations, animations → `use*.ts` hooks. Pure transforms (sort, image url) → standalone
  files with no React/Redux import, so they are trivially unit-testable.
- `model/` owns state; components read via selectors and dispatch thunks/actions — never reach into
  store internals.
- A non-trivial component lives in its own folder (`index.tsx` / `use<X>.ts` / `styles.ts` / `utils.ts`).

---

## 4. Domain types

```ts
type Post = { userId: number; id: number; title: string; body: string };

type EnrichedPost = Post & {
  imageThumbUrl: string; // 32x32
  imageFullUrl: string;  // 300x300, same photo, higher res
};
```

`EnrichedPost` is what we persist. Both image URLs are computed **once** at enrich time and frozen.

---

## 5. Data flow & ТЗ invariants

These map directly to the assignment requirements. Treat them as hard invariants — violating any
of them is a bug.

1. **Single fetch, ever.** On app mount dispatch `loadPosts`. The thunk early-returns if posts are
   already loaded (`selectIsLoaded` = `allIds.length > 0`). One `GET https://jsonplaceholder.typicode.com/posts`
   returns all 100; we enrich + persist. After that it is never fetched again — including on app
   reopen (rehydrated from MMKV).
2. **Enrichment once.** When posts first arrive, build `imageThumbUrl` (32×32) and `imageFullUrl`
   (300×300) per post and store them on the `EnrichedPost`. Never regenerate. Because generation is
   seeded by `id`, regeneration would yield the same URLs anyway — but we still persist and reuse.
3. **Details reads from store.** `DetailsScreen` selects the post by id from the store. Do **not**
   call `GET /posts/{id}` — the list response already contains the full body. This honours
   "never re-requested".
4. **Persistence.** Posts (entities + ids) and favourites are persisted via redux-persist + MMKV.
   On reopen: data is rehydrated, favourites are already marked, zero network calls to `/posts`.
5. **Chunked reveal is client-side only.** The list shows `INITIAL_REVEAL` (20) items, then
   `+REVEAL_STEP` (10) on `onEndReached`, sliced from the in-memory sorted array. No per-page
   network requests. `revealCount` is **not** persisted (resets to 20 on launch); favourites still
   float to the top immediately because favourite state is persisted.
6. **Images downloaded lazily.** The list renders only the 32×32 thumbnail. The 300×300 image is
   downloaded only when its `DetailsScreen` opens (see §8).

> Note: the posts JSON is tiny (~25 KB for 100), so it is fetched once (per the ТЗ "requested only
> once") and the list is revealed incrementally from memory — a chunked UX without repeated network
> calls. The heavy part (images) is what loads progressively.

---

## 6. State shape

```ts
// postsSlice — uses createEntityAdapter<EnrichedPost>
type PostsState = EntityState<EnrichedPost, number> & {
  status: Status;        // STATUS const object: idle | loading | success | error
  error?: string;
  revealCount: number;   // not persisted; starts at INITIAL_REVEAL
};

// favouritesSlice
type FavouritesState = {
  ids: number[]; // ordered, index 0 = most recently favourited (LIFO)
};
```

- `STATUS` is a `const` object with a derived type (no bare `"loading"` literals).
- Toggling favourite ON → `ids.unshift(id)`; OFF → remove. Order encodes "last favourited on top".
- Persist whitelist: `posts` (entities + ids only) and `favourites`. `revealCount`/`status` reset
  on launch; `status` rehydrates to `idle` and is re-derived.

---

## 7. Sorting & favourites display

Pure function in `model/sort.ts`:

```
visibleOrder = [ ...favouriteIds (LIFO order),
                 ...nonFavouriteIds (original API order) ]
displayed    = visibleOrder.slice(0, revealCount)
```

- Favourites always render at the top, most-recent first; non-favourites keep API order below.
- Favouriting a not-yet-revealed post pops it to the top (becomes visible). Unfavouriting drops it
  back to its API-order slot (may scroll out of the reveal window) — acceptable, document it.
- Favourite cards are visually highlighted with a distinct background/border from `theme/colors.ts`
  (never inline hex).

---

## 8. Images

**Generation (`model/images.ts`, deterministic, from FakerJS):**
- Each post's images come from FakerJS's image API (`faker.image.url`), seeded by the post `id`.
  Re-seeding per id before each call makes the 32×32 (list) and 300×300 (details) URLs resolve to
  the **same photo** at two resolutions. Built once at enrich time and frozen on the entity.

```ts
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

const imageUrl = (id: number, size: number) => {
  faker.seed(id);
  return faker.image.url({ width: size, height: size });
};
```

**Rendering (`shared/ui/ProgressiveImage`, FastImage):**
- List: render the 32×32 thumb only. `cache: immutable`, `priority: low/normal`.
- Details: render the 32×32 thumb instantly (already cached from the list), simultaneously load the
  300×300 (`priority: high`), and **fade-swap** to it on `onLoad`. Two stacked `FastImage` layers;
  the full image is absolutely positioned over the thumb with animated opacity 0→1.
- Animation lives in `useProgressiveImage.ts` (animation-in-hooks rule); the component consumes the
  returned animated style.
- FastImage disk cache makes images "downloaded once"; URLs are persisted so they never change.

---

## 9. Navigation

- `createNativeStackNavigator`. Routes via a `ROUTES` const object + typed `RootStackParamList`.
- Screens: `Posts` (header title **"Posts"**) → `Details` (header title **"Details"**, param
  `{ postId: number }`), with the native back button.

---

## 10. UX states

Every async surface handles: **loading** (spinner), **error** (message + retry that re-dispatches
`loadPosts`), **empty** (only realistically before first load). Keep them as small reusable
`shared/ui` components.

---

## 11. Code conventions (project-specific, on top of global)

**Functions:**
Default to arrow functions for components and helpers. Reach for a `function` declaration only in
the rare case where you actually depend on hoisting.
```typescript
export const PostCard = (props: PostCardProps) => {};
const buildImageUrls = (id: number) => {};
```

**No comments:**
Let naming and structure carry the meaning — the code should read without prose. The only comment
worth keeping explains a hack, a workaround, or an invariant that genuinely isn't obvious from the
code itself; never one that just restates what the line already does.

**No magic strings:**
Don't compare, switch, return, or key off a bare string literal. Declare a `const` object and derive
its type from it, then reference the members — see `STATUS` and `ROUTES` in this project.
```typescript
const STATUS = { LOADING: "loading", SUCCESS: "success", ERROR: "error" } as const;
type Status = (typeof STATUS)[keyof typeof STATUS];

if (state.status === STATUS.SUCCESS) {} // not: state.status === "success"
```

**Extract on the second use:**
The first occurrence stays inline. The *second* identical occurrence is the trigger to pull it into
a shared helper / constant / hook / component that both call-sites use. Don't abstract before that —
honest duplication is cheaper to undo than the wrong abstraction.

**Props receive variables, not expressions:**
JSX prop sites list values; they don't derive them. Move multi-line ternaries and any non-trivial
computation into a named variable (or helper) one scope above the `return`.

**Inline JSX handlers:**
A 1–3 line handler can live inline on the element. Once it reaches 4+ lines, gets reused, or turns
non-trivial, lift it to a named `const` above `return`. Don't relocate UI-only state into a hook
just to give a handler somewhere to sit.

**Nested ternaries:**
A two-deep ternary becomes a helper with early `return`s. Four or more cases become a `switch`.

**Immutable updates:**
Prefer a generic `updateAt(arr, idx, patch)` over `arr.map((x, i) => i === idx ? { ...x, ...patch } : x)`;
keep one such helper in `shared/lib`. Compose small helpers for nested updates instead of stacking
ternaries.

**Array pipelines over `for…of`:**
For filter → flatten → transform → aggregate, prefer `.filter().flatMap().reduce()`. Keep `for…of`
only where you need an early `break` or the iteration is genuinely procedural.

**Component folder layout:**
A non-trivial component gets its own folder: `index.tsx` (the view — JSX only), `use<X>.ts`
(hooks/logic), `styles.ts`, `utils.ts`. Presentation stays in the view; logic, derivations, and
animations belong in their own files.

**Animations in hooks:**
Keep animation shared values, effects, and animated styles inside a custom hook; the component just
consumes the returned style.
```typescript jsx
const { fadeStyle } = useProgressiveImage(fullUrl);
return <Animated.View style={[styles.fullImage, fadeStyle]} />;
```

**Colors:**
No inline color literals (`hex`, `rgb`, `rgba`, `hsl/hsla`) anywhere — import from `@/theme/colors`.
Promote a value to a token the moment it's used twice; a genuine one-off may stay inline.

**Project plumbing:**
Typed Redux hooks (`useAppDispatch` / `useAppSelector`); selectors memoized with `createSelector`.
`StyleSheet.create` + theme tokens (`spacing`, `radii`, `typography`) — no ad-hoc magic numbers.
Imports go through the `@/` alias, never deep relative `../../..`.

---

## 12. Testing

- **Pure logic (required):** `sort.ts` (favourites LIFO on top, non-favourites API order),
  `favouritesSlice` reducers (toggle add/remove + ordering), `images.ts` (same seed ⇒ same photo,
  stable across calls, distinct sizes), key selectors.
- **Components:** `PostCard` (renders title/body/thumb, applies favourite highlight),
  `FavouriteButton` (label toggles add/remove ↔ favourite state). At least one screen-level render
  with a mock store.
- Keep tests colocated or under `__tests__/` mirroring `src/`.

---

## 13. Tooling & run

- Install: **one command** → `yarn` (a `postinstall` runs `pod install` on macOS only).
- Run: **second command** → `yarn ios` / `yarn android`.
- Scripts: `start`, `ios`, `android`, `lint`, `typecheck` (`tsc --noEmit`), `test`.
- README must document exactly: clone → `yarn` → `yarn ios` (or `yarn android`), prerequisites
  (Node, Xcode/CocoaPods, Android SDK), and the architecture overview.

---

## 14. Key design decisions

Choices made up front, with the reasoning — keep them unless a requirement forces otherwise.

- **Normalized state with `createEntityAdapter`.** Posts are stored by id (O(1) lookup, stable
  insertion order, generated selectors). A state manager is mandatory; Redux Toolkit gives slices,
  async thunks, and memoized selectors with minimal boilerplate and a clean UI/logic/state split.
- **MMKV over AsyncStorage.** Synchronous and fast, so rehydration has no async race; wrapped as a
  `redux-persist` storage adapter, keeping persistence declarative (whitelist what survives).
- **Single fetch + client-side reveal.** `/posts` returns all 100 items (~25 KB), so fetch it once
  (per the ТЗ "requested only once"), persist it, and reveal the list in chunks from memory — no
  repeated network calls, and a reopen serves entirely from MMKV.
- **Details reads from the store.** The list response already contains each post in full and the ТЗ
  forbids re-requesting data, so DetailsScreen selects the post by id from the store instead of
  hitting the network again.
- **Deterministic FakerJS images.** `faker.image.url` seeded by post id yields the same photo at
  32×32 and 300×300; generated once and frozen on the persisted entity.
- **Favourites as an ordered id list (LIFO).** Index 0 = most recently favourited, which gives
  "newest favourite floats to the top" for free; the ordering is a pure, unit-tested function.
- **Pure logic isolated from React.** `sort.ts` / `images.ts` / `selectors.ts` carry no React or
  Redux imports, so they are trivially testable in isolation.

---

## 15. Build order & definition of done

**Build order** — each layer is independently testable before the next depends on it:
1. `types/` + `constants/` — domain model and config.
2. `features/posts/api` + pure logic (`images.ts`, `sort.ts`).
3. State — slices, selectors, store, persist wiring.
4. `navigation/` — typed routes + native stack.
5. `shared/ui` primitives, then feature screens (view + `use*` hook + `styles`).
6. Tests — pure logic first, then components.

**Verification gates** — must stay green at every step:
- `yarn typecheck` (`tsc --noEmit`), `yarn test` (Jest), `yarn lint` (ESLint).

**Definition of done:**
- All ТЗ acceptance criteria (F1–F6) satisfied; both iOS and Android build and run.
- Single-fetch + persistence verified: a reopen performs zero network calls and favourites are
  already marked.
- No `any`, no inline hex, no magic strings; imports go through the `@/` alias.
