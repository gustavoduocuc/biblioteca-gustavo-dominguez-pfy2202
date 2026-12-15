import { createAppStore } from './store';

describe('The App Store', () => {
  it('starts with the registered domains', () => {
    const store = createAppStore();

    expect(store.getState()).toEqual({
      filters: { genre: null, search: '' },
      catalog: {
        genres: { status: 'idle', items: [], error: null },
        books: { status: 'idle', items: [], total: 0, error: null, genre: null, requestId: null },

      },
      users: { status: 'idle', items: [], error: null },
    });
  });

  it('creates an independent store on every call', () => {
    const first = createAppStore();
    const second = createAppStore();

    expect(first).not.toBe(second);
  });

  it('keeps the state it starts with when one is given', () => {
    const store = createAppStore({
      filters: { genre: 'ficcion', search: '' },
    });

    expect(store.getState().filters.genre).toBe('ficcion');
  });
});
