import { restFailsWith, restRespondsEmpty, restRespondsEmptyBooks } from '../mocks/scenarios';
import { server } from '../mocks/server';
import { createAppStore } from '../store/store';
import {
  catalogReducer,
  fetchBooksSummary,
  fetchGenres,
  selectBooksView,
  selectGenreOptions,
} from './catalogSlice';

describe('The Catalog Slice', () => {
  it('marks genres as loading then succeeded', async () => {
    const store = createAppStore();

    const pending = store.dispatch(fetchGenres());
    expect(store.getState().catalog.genres.status).toBe('loading');

    await pending;

    expect(store.getState().catalog.genres.status).toBe('succeeded');
    expect(selectGenreOptions(store.getState())).toHaveLength(7);
  });

  it('marks genres as failed with a Spanish message', async () => {
    server.use(restFailsWith('/api/genres', 500, 'No se pudieron cargar los géneros.'));
    const store = createAppStore();

    await store.dispatch(fetchGenres());

    expect(store.getState().catalog.genres).toEqual(
      expect.objectContaining({
        status: 'failed',
        error: 'No se pudieron cargar los géneros.',
      })
    );
  });

  it('does not treat an aborted genres request as a failure', async () => {
    const store = createAppStore();
    const promise = store.dispatch(fetchGenres());
    promise.abort();
    await promise;

    expect(store.getState().catalog.genres.status).not.toBe('failed');
  });

  it('loads the books summary and exposes a data view', async () => {
    const store = createAppStore();

    await store.dispatch(fetchBooksSummary({ genre: 'ciencia' }));

    const view = selectBooksView(store.getState());
    expect(view.kind).toBe('data');
    expect(view.items.length).toBeGreaterThan(0);
    expect(view.total).toBe(view.items.length);
  });

  it('exposes an empty view when the genre has no books', async () => {
    const store = createAppStore();

    await store.dispatch(fetchBooksSummary({ genre: 'ensayo' }));

    expect(selectBooksView(store.getState())).toEqual({
      kind: 'empty',
      items: [],
      total: 0,
      error: null,
    });
  });

  it('marks books as failed when the request fails', async () => {
    server.use(restFailsWith('/api/books', 500, 'No se pudieron cargar los libros.'));
    const store = createAppStore();

    await store.dispatch(fetchBooksSummary({ genre: 'ficcion' }));

    expect(selectBooksView(store.getState()).kind).toBe('error');
    expect(selectBooksView(store.getState()).error).toBe('No se pudieron cargar los libros.');
  });

  it('keeps the books of the last genre selected', async () => {
    const store = createAppStore();
    const first = store.dispatch(fetchBooksSummary({ genre: 'ficcion' }));
    const second = store.dispatch(fetchBooksSummary({ genre: 'ciencia' }));
    await Promise.all([first, second]);

    expect(store.getState().catalog.books.genre).toBe('ciencia');
    expect(store.getState().catalog.books.items.every(function isScience(book) {
      return book.genre === 'ciencia';
    })).toBe(true);
  });

  it('memoizes the books view for the same state', () => {
    const state = {
      catalog: {
        genres: catalogReducer(undefined, { type: 'unknown' }).genres,
        books: {
          status: 'succeeded',
          items: [{ isbn: '1' }],
          total: 1,
          error: null,
          genre: 'ficcion',
          requestId: null,
        },
      },
    };

    expect(selectBooksView(state)).toBe(selectBooksView(state));
  });


  it('treats an empty books payload as empty', async () => {
    server.use(restRespondsEmptyBooks('/api/books'));
    const store = createAppStore();

    await store.dispatch(fetchBooksSummary({ genre: 'ficcion' }));

    expect(selectBooksView(store.getState()).kind).toBe('empty');
  });

  it('builds genre options from loaded genres', async () => {
    server.use(restRespondsEmpty('/api/genres'));
    const store = createAppStore();
    await store.dispatch(fetchGenres());

    expect(selectGenreOptions(store.getState())).toEqual([]);
  });
});
