import { restFailsWith, restRespondsEmpty } from '../mocks/scenarios';
import { server } from '../mocks/server';
import { createAppStore } from '../store/store';
import { fetchGenres, selectGenreOptions } from './catalogSlice';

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

  it('builds genre options from loaded genres', async () => {
    server.use(restRespondsEmpty('/api/genres'));
    const store = createAppStore();
    await store.dispatch(fetchGenres());

    expect(selectGenreOptions(store.getState())).toEqual([]);
  });
});
