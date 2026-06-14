import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  selectFavouriteIds,
  selectPostById,
} from '@/features/posts/model/selectors';
import { toggleFavourite } from '@/features/posts/model/favouritesSlice';

export const useDetailsScreen = (postId: number) => {
  const dispatch = useAppDispatch();
  const post = useAppSelector(selectPostById(postId));
  const favouriteIds = useAppSelector(selectFavouriteIds);
  const isFavourite = favouriteIds.includes(postId);

  const onToggleFavourite = useCallback(() => {
    dispatch(toggleFavourite(postId));
  }, [dispatch, postId]);

  return { post, isFavourite, onToggleFavourite };
};
