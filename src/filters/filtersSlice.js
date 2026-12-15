import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  genre: null,
  search: '',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    genreSelected(state, action) {
      state.genre = action.payload;
    },
    searchChanged(state, action) {
      state.search = action.payload;
    },
    filtersReset() {
      return initialState;
    },
  },
});

export const { genreSelected, searchChanged, filtersReset } = filtersSlice.actions;
export const filtersReducer = filtersSlice.reducer;

export function selectGenre(state) {
  return state.filters.genre;
}

export function selectSearch(state) {
  return state.filters.search;
}
