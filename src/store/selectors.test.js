import { genreSelected, searchChanged } from '../filters/filtersSlice';
import { createAppStore } from './store';

describe('The Store Actions', () => {
  it('only exposes read-oriented actions for filters', () => {
    const store = createAppStore();
    store.dispatch(genreSelected('ficcion'));
    store.dispatch(searchChanged('mapa'));

    expect(store.getState().filters).toEqual({ genre: 'ficcion', search: 'mapa' });
    expect(Object.keys(store.getState())).toEqual(['filters', 'catalog', 'users']);
  });
});
