import { createSelector } from '@reduxjs/toolkit';
import { postsAdapter } from '@/features/posts/model/postsSlice';
import { orderPostIds } from '@/features/posts/model/sort';
import type { RootState } from '@/app/store';

const adapterSelectors = postsAdapter.getSelectors<RootState>(
  state => state.posts,
);

export const selectAllPostIds = adapterSelectors.selectIds;
export const selectPostEntities = adapterSelectors.selectEntities;

export const selectPostById = (id: number) => (state: RootState) =>
  adapterSelectors.selectById(state, id);

export const selectPostsStatus = (state: RootState) => state.posts.status;
export const selectPostsError = (state: RootState) => state.posts.error;
export const selectRevealCount = (state: RootState) => state.posts.revealCount;

export const selectFavouriteIds = (state: RootState) => state.favourites.ids;

export const selectOrderedPostIds = createSelector(
  [selectAllPostIds, selectFavouriteIds],
  (allIds, favouriteIds) => orderPostIds([...allIds], favouriteIds),
);

export const selectVisiblePosts = createSelector(
  [selectPostEntities, selectOrderedPostIds, selectRevealCount],
  (entities, orderedIds, revealCount) =>
    orderedIds
      .slice(0, revealCount)
      .map(id => entities[id])
      .filter((post): post is NonNullable<typeof post> => Boolean(post)),
);

export const selectCanRevealMore = createSelector(
  [selectOrderedPostIds, selectRevealCount],
  (orderedIds, revealCount) => revealCount < orderedIds.length,
);
