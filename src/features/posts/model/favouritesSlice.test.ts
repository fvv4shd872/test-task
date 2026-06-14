import {
  favouritesReducer,
  toggleFavourite,
} from '@/features/posts/model/favouritesSlice';

describe('favouritesSlice', () => {
  it('adds a new favourite to the front of the list', () => {
    const state = favouritesReducer({ ids: [2] }, toggleFavourite(5));
    expect(state.ids).toEqual([5, 2]);
  });

  it('removes an already favourited id', () => {
    const state = favouritesReducer({ ids: [5, 2] }, toggleFavourite(5));
    expect(state.ids).toEqual([2]);
  });

  it('toggles the same id off when pressed twice', () => {
    const added = favouritesReducer({ ids: [] }, toggleFavourite(1));
    const removed = favouritesReducer(added, toggleFavourite(1));
    expect(removed.ids).toEqual([]);
  });
});
