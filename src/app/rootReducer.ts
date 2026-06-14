import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import { reduxStorage } from '@/shared/storage/mmkv';
import { postsReducer } from '@/features/posts/model/postsSlice';
import { favouritesReducer } from '@/features/posts/model/favouritesSlice';

const postsPersistConfig = {
  key: 'posts',
  storage: reduxStorage,
  whitelist: ['ids', 'entities'],
};

const favouritesPersistConfig = {
  key: 'favourites',
  storage: reduxStorage,
  whitelist: ['ids'],
};

export const rootReducer = combineReducers({
  posts: persistReducer(postsPersistConfig, postsReducer),
  favourites: persistReducer(favouritesPersistConfig, favouritesReducer),
});
