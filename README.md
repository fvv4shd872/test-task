# TestTask — Posts & Favourites

A small React Native (bare, **not Expo**) app for iOS and Android that shows a list of posts,
opens each one on a details screen, and lets you toggle it as a favourite. Favourited posts are
highlighted and float to the top of the list. Data and favourites are persisted, so on a second
launch nothing is re-fetched and favourites are already marked.

This project was built **AI-only** (Claude Code, agent-driven). The process artifacts required by
the assignment live in [`docs/ai/`](docs/ai/): the [rules/conventions](CLAUDE.md), the
[prompts](docs/ai/prompts.md), and a [session transcript](docs/ai/transcript.md).

## Stack

- **React Native 0.86** + **TypeScript** (strict)
- **React Navigation 7** (native stack)
- **Redux Toolkit** (entity adapter, async thunk, memoized selectors) + **react-redux**
- **redux-persist** backed by **react-native-mmkv** (fast, synchronous storage)
- **@faker-js/faker** — deterministic, seeded post images
- **@d11/react-native-fast-image** — disk-cached images with a progressive thumbnail → full swap
- **Jest** + **@testing-library/react-native**

## Requirements

- Node `>= 22.11`
- **Yarn** (classic) — the package manager used by this project
- Watchman (recommended on macOS)
- **iOS:** Xcode + CocoaPods (via Bundler). The new React Native architecture is enabled.
- **Android:** JDK 17, Android SDK, an emulator or device

## Install & run

Install once — the `postinstall` hook runs `pod install` automatically on macOS:

```bash
yarn
```

Then run the app:

```bash
yarn ios       # iOS simulator
# or
yarn android   # Android emulator/device
```

> If the iOS pods step is skipped (e.g. CocoaPods not yet set up), run it manually:
> `cd ios && bundle install && bundle exec pod install`.

### Other scripts

```bash
yarn start       # Metro bundler
yarn test        # Jest unit + component tests
yarn typecheck   # tsc --noEmit
yarn lint        # ESLint
```

## Architecture

Feature-based clean architecture with a strict **UI / logic / state** split. Imports use the `@/`
alias (→ `src/`).

```
src/
  app/              # store, root reducer, typed redux hooks
  navigation/       # native stack navigator + typed routes
  constants/        # config (endpoints, page/image sizes) + STATUS enum
  types/            # Post / EnrichedPost domain models
  shared/
    theme/          # colors, spacing, radii, typography tokens
    storage/        # MMKV instance + redux-persist adapter
    ui/             # Spinner, ErrorView, EmptyView, ProgressiveImage
  features/posts/
    api/            # fetchPosts (single network call)
    model/          # postsSlice, favouritesSlice, selectors, sort, images
    ui/             # PostsScreen, DetailsScreen, PostCard, FavouriteButton
```

Each non-trivial component lives in its own folder: `index.tsx` (view), `use<X>.ts` (logic/hooks),
`styles.ts`. Pure logic (sorting, image-url building) sits in dependency-free modules so it is
trivially unit-testable.

## How the assignment requirements are met

- **Fetched only once, ever.** `loadPosts` is dispatched on mount but is guarded by a thunk
  `condition` — it bails out if posts already exist. The posts list (`GET /posts`, all 100, ~25 KB)
  is fetched a single time, enriched with Faker images, and persisted. It is never re-fetched —
  including on app reopen (state is rehydrated from MMKV, zero network calls).
- **Chunked list, no extra requests.** The user-visible "load 20, then 10 more on scroll" is done
  **client-side** by revealing slices of the already-loaded, in-memory list — not via paginated
  network requests. This preserves the chunked UX while honouring "requested only once".
- **Images added once.** Both the 32×32 (list) and 300×300 (details) URLs are generated once per
  post, seeded deterministically by the post id (the same photo at two resolutions), and persisted.
- **Details reads from the store.** The details screen selects the post by id from the store; it
  does not call `/posts/{id}`, so nothing is ever re-requested.
- **Progressive images.** The list downloads only the 32×32 thumbnail. The details screen shows the
  cached thumbnail instantly, loads the 300×300 in the background, and fades it in once ready.
  FastImage keeps images on disk so they are downloaded only once.
- **Favourites.** Toggling a favourite persists it immediately. In the list, favourites are
  highlighted and floated to the top, most-recently-favourited first; non-favourites keep API order.
- **Persistence.** Posts (entities + ids) and favourite ids are persisted via redux-persist + MMKV.
  Reveal count and transient fetch status are intentionally not persisted (they reset per launch);
  favourites still appear at the top immediately because favourite state is restored.

## State management

- `postsSlice` — an entity adapter holding `EnrichedPost`s, plus `status`, `error`, and
  `revealCount`. `loadPosts` (async thunk) fetches + enriches; `revealMore` extends the visible
  window by 10.
- `favouritesSlice` — an ordered `ids` array; index `0` is the most recently favourited.
- `selectors.ts` — memoized derivations: ordered ids (favourites first), the visible slice, and
  whether more can be revealed.

## Testing

```bash
yarn test
```

Covers the pure logic (sort ordering, image seeding, favourites reducer, selectors) and the key
components (`PostCard`, `FavouriteButton`).

## Notes

- The visual design is intentionally simple and token-driven (`shared/theme`); it can be re-skinned
  without touching component logic.
