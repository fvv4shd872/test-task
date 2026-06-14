import {
  createAsyncThunk,
  createEntityAdapter,
  createSlice,
} from '@reduxjs/toolkit';
import type { EntityState } from '@reduxjs/toolkit';
import { fetchPosts } from '@/features/posts/api/postsApi';
import { enrichPosts } from '@/features/posts/model/images';
import { INITIAL_REVEAL, REVEAL_STEP } from '@/constants/config';
import { MESSAGES } from '@/constants/messages';
import { STATUS } from '@/constants/status';
import type { Status } from '@/constants/status';
import type { EnrichedPost } from '@/types/post';
import type { RootState } from '@/app/store';

export const postsAdapter = createEntityAdapter<EnrichedPost>();

type PostsExtraState = {
  status: Status;
  error?: string;
  revealCount: number;
};

export type PostsState = EntityState<EnrichedPost, number> & PostsExtraState;

const initialState: PostsState = postsAdapter.getInitialState({
  status: STATUS.IDLE,
  revealCount: INITIAL_REVEAL,
});

export const loadPosts = createAsyncThunk<
  EnrichedPost[],
  void,
  { state: RootState }
>(
  'posts/loadPosts',
  async (_, { signal }) => {
    const posts = await fetchPosts(signal);
    return enrichPosts(posts);
  },
  {
    condition: (_, { getState }) => {
      const { status, ids } = getState().posts;
      return status !== STATUS.SUCCESS && ids.length === 0;
    },
  },
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    revealMore: state => {
      state.revealCount = Math.min(
        state.revealCount + REVEAL_STEP,
        state.ids.length,
      );
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadPosts.pending, state => {
        state.status = STATUS.LOADING;
        state.error = undefined;
      })
      .addCase(loadPosts.fulfilled, (state, action) => {
        postsAdapter.setAll(state, action.payload);
        state.status = STATUS.SUCCESS;
        state.revealCount = INITIAL_REVEAL;
      })
      .addCase(loadPosts.rejected, (state, action) => {
        state.status = STATUS.ERROR;
        state.error = action.error.message ?? MESSAGES.FALLBACK_ERROR;
      });
  },
});

export const { revealMore } = postsSlice.actions;
export const postsReducer = postsSlice.reducer;
