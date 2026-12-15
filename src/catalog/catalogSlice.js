import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { getGenres } from '../api/genres';
import { isAbortError } from '../api/isAbortError';

const remoteInitial = {
  status: 'idle',
  items: [],
  error: null,
};

export const fetchGenres = createAsyncThunk('catalog/fetchGenres', async function loadGenres(_arg, thunkApi) {
  try {
    return await getGenres({ signal: thunkApi.signal });
  } catch (error) {
    if (isAbortError(error) || thunkApi.signal.aborted) {
      return thunkApi.rejectWithValue({ aborted: true });
    }
    return thunkApi.rejectWithValue({ message: error.message });
  }
});

const catalogSlice = createSlice({
  name: 'catalog',
  initialState: {
    genres: remoteInitial,
  },
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchGenres.pending, function markLoading(state) {
        state.genres.status = 'loading';
        state.genres.error = null;
      })
      .addCase(fetchGenres.fulfilled, function markSucceeded(state, action) {
        state.genres.status = 'succeeded';
        state.genres.items = action.payload;
        state.genres.error = null;
      })
      .addCase(fetchGenres.rejected, function markFailed(state, action) {
        if (action.meta.aborted || action.payload?.aborted) {
          return;
        }
        state.genres.status = 'failed';
        state.genres.error = action.payload?.message || action.error.message;
      });
  },
});

export const catalogReducer = catalogSlice.reducer;

export function selectGenresState(state) {
  return state.catalog.genres;
}

export const selectGenreOptions = createSelector([selectGenresState], function toOptions(genres) {
  return genres.items.map(function toOption(genre) {
    return { value: genre.id, label: genre.name };
  });
});
