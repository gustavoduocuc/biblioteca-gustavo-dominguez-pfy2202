import { filtersReducer, filtersReset, genreSelected, searchChanged, selectGenre, selectSearch } from './filtersSlice';

describe('The Filters Slice', () => {
  it('starts without a genre and with an empty search', () => {
    expect(filtersReducer(undefined, { type: 'unknown' })).toEqual({ genre: null, search: '' });
  });

  it('keeps the selected genre', () => {
    const state = filtersReducer(undefined, genreSelected('ficcion'));

    expect(selectGenre({ filters: state })).toBe('ficcion');
  });

  it('keeps the search text', () => {
    const state = filtersReducer(undefined, searchChanged('espejos'));

    expect(selectSearch({ filters: state })).toBe('espejos');
  });

  it('resets the filters', () => {
    const dirty = filtersReducer(filtersReducer(undefined, genreSelected('ciencia')), searchChanged('x'));
    const state = filtersReducer(dirty, filtersReset());

    expect(state).toEqual({ genre: null, search: '' });
  });
});
