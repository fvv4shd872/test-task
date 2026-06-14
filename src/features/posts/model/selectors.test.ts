import {
  selectOrderedPostIds,
  selectVisiblePosts,
} from '@/features/posts/model/selectors';
import type { RootState } from '@/app/store';
import type { EnrichedPost } from '@/types/post';

const post = (id: number): EnrichedPost => ({
  userId: 1,
  id,
  title: `title ${id}`,
  body: `body ${id}`,
  imageThumbUrl: `thumb-${id}`,
  imageFullUrl: `full-${id}`,
});

const buildState = (favouriteIds: number[], revealCount: number): RootState =>
  ({
    posts: {
      ids: [1, 2, 3],
      entities: { 1: post(1), 2: post(2), 3: post(3) },
      status: 'success',
      revealCount,
    },
    favourites: { ids: favouriteIds },
  } as unknown as RootState);

describe('posts selectors', () => {
  it('orders favourites first, then the remaining API order', () => {
    expect(selectOrderedPostIds(buildState([3], 20))).toEqual([3, 1, 2]);
  });

  it('limits visible posts to the reveal count', () => {
    const visible = selectVisiblePosts(buildState([], 2));
    expect(visible.map(item => item.id)).toEqual([1, 2]);
  });
});
