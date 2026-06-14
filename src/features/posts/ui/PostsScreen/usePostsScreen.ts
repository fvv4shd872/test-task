import { useCallback, useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  selectCanRevealMore,
  selectFavouriteIds,
  selectPostsError,
  selectPostsStatus,
  selectVisiblePosts,
} from '@/features/posts/model/selectors';
import { loadPosts, revealMore } from '@/features/posts/model/postsSlice';
import { STATUS } from '@/constants/status';

export const usePostsScreen = () => {
  const dispatch = useAppDispatch();
  const posts = useAppSelector(selectVisiblePosts);
  const favouriteIds = useAppSelector(selectFavouriteIds);
  const status = useAppSelector(selectPostsStatus);
  const error = useAppSelector(selectPostsError);
  const canRevealMore = useAppSelector(selectCanRevealMore);

  const favouriteSet = useMemo(() => new Set(favouriteIds), [favouriteIds]);

  useEffect(() => {
    dispatch(loadPosts());
  }, [dispatch]);

  const onEndReached = useCallback(() => {
    if (canRevealMore) {
      dispatch(revealMore());
    }
  }, [canRevealMore, dispatch]);

  const onRetry = useCallback(() => {
    dispatch(loadPosts());
  }, [dispatch]);

  const isInitialLoading = status === STATUS.LOADING && posts.length === 0;
  const isError = status === STATUS.ERROR && posts.length === 0;

  return {
    posts,
    favouriteSet,
    isInitialLoading,
    isError,
    error,
    onEndReached,
    onRetry,
  };
};
