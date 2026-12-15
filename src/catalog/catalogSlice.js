import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { getBooks } from '../api/books';
import { getGenres } from '../api/genres';
import { isAbortError } from '../api/isAbortError';

const remoteInitial = {
  status: 'idle',
  items: [],
  error: null,
};

const booksInitial = {
  status: 'idle',
  items: [],
  total: 0,
  error: null,
  genre: null,
  requestId: null,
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

export const fetchBooksSummary = createAsyncThunk(
  'catalog/fetchBooksSummary',
  async function loadBooks(arg, thunkApi) {
    try {
      return await getBooks({
        genre: arg?.genre ?? undefined,
        limit: arg?.limit,
        signal: thunkApi.signal,
      });

    } catch (error) {
      if (isAbortError(error) || thunkApi.signal.aborted) {
        return thunkApi.rejectWithValue({ aborted: true });
      }
      return thunkApi.rejectWithValue({ message: error.message });
    }
  }
);

const catalogSlice = createSlice({
  name: 'catalog',
  initialState: {
    genres: remoteInitial,
    books: booksInitial,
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
      })

      .addCase(fetchBooksSummary.pending, function markBooksLoading(state, action) {
        state.books.status = 'loading';
        state.books.error = null;
        state.books.requestId = action.meta.requestId;
      })
      .addCase(fetchBooksSummary.fulfilled, function markBooksSucceeded(state, action) {
        if (state.books.requestId !== action.meta.requestId) {
          return;
        }
        state.books.status = 'succeeded';
        state.books.items = action.payload.books;
        state.books.total = action.payload.total;
        state.books.genre = action.payload.genre;
        state.books.error = null;
      })
      .addCase(fetchBooksSummary.rejected, function markBooksFailed(state, action) {
        if (
          action.meta.aborted ||
          action.payload?.aborted ||
          state.books.requestId !== action.meta.requestId
        ) {
          return;
        }
        state.books.status = 'failed';
        state.books.error = action.payload?.message || action.error.message;
      });


  },
});

export const catalogReducer = catalogSlice.reducer;

export function selectGenresState(state) {
  return state.catalog.genres;
}

export function selectBooksState(state) {
  return state.catalog.books;
}

export const selectGenreOptions = createSelector([selectGenresState], function toOptions(genres) {
  return genres.items.map(function toOption(genre) {
    return { value: genre.id, label: genre.name };
  });
});

export const selectBooksView = createSelector([selectBooksState], function toView(books) {
  if (books.status === 'loading' || books.status === 'idle') {
    return { kind: 'loading', items: [], total: 0, error: null };
  }
  if (books.status === 'failed') {
    return { kind: 'error', items: [], total: 0, error: books.error };
  }
  if (books.items.length === 0) {
    return { kind: 'empty', items: [], total: books.total, error: null };
  }
  return { kind: 'data', items: books.items, total: books.total, error: null };
});

export function selectBooksSelectedGenreName(state) {
  const genreId = state.catalog.books.genre;
  if (!genreId) {
    return null;
  }
  const match = state.catalog.genres.items.find(function findGenre(genre) {
    return genre.id === genreId;
  });
  return match ? match.name : genreId;
}
