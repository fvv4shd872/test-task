import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type FavouritesState = {
  ids: number[];
};

const initialState: FavouritesState = {
  ids: [],
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite: (state, action: PayloadAction<number>) => {
      const id = action.payload;

      if (state.ids.includes(id)) {
        state.ids = state.ids.filter(favouriteId => favouriteId !== id);
        return;
      }

      state.ids.unshift(id);
    },
  },
});

export const { toggleFavourite } = favouritesSlice.actions;
export const favouritesReducer = favouritesSlice.reducer;
