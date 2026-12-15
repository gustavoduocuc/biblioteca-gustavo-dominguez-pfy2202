import { searchChanged } from '../filters/filtersSlice';
import { restFailsWith, restRespondsEmpty } from '../mocks/scenarios';
import { server } from '../mocks/server';
import { createAppStore } from '../store/store';
import { fetchUsers, selectUsersFiltered, selectUsersSorted } from './usersSlice';


describe('The Users Slice', () => {
  it('loads and sorts the users by name', async () => {
    const store = createAppStore();

    await store.dispatch(fetchUsers());

    const sorted = selectUsersSorted(store.getState());
    expect(sorted).toHaveLength(8);
    expect(sorted[0].name.localeCompare(sorted[1].name, 'es')).toBeLessThanOrEqual(0);
  });

  it('marks users as failed with a Spanish message', async () => {
    server.use(restFailsWith('/api/users', 500, 'No se pudieron cargar los usuarios.'));
    const store = createAppStore();

    await store.dispatch(fetchUsers());

    expect(store.getState().users).toEqual(
      expect.objectContaining({
        status: 'failed',
        error: 'No se pudieron cargar los usuarios.',
      })
    );
  });

  it('keeps an empty list when the endpoint is empty', async () => {
    server.use(restRespondsEmpty('/api/users'));
    const store = createAppStore();

    await store.dispatch(fetchUsers());

    expect(store.getState().users.status).toBe('succeeded');
    expect(selectUsersSorted(store.getState())).toEqual([]);
  });

  it('memoizes the sorted users for the same state', () => {
    const state = {
      users: {
        status: 'succeeded',
        items: [
          { id: '2', name: 'Zoe' },
          { id: '1', name: 'Ana' },
        ],
        error: null,
      },
    };

    expect(selectUsersSorted(state)).toBe(selectUsersSorted(state));
  });

  it('filters users by search text case-insensitively', () => {
    const state = {
      filters: { genre: null, search: 'cam' },
      users: {
        status: 'succeeded',
        items: [
          { id: 'u1', name: 'Camila Rojas', activeLoans: 1 },
          { id: 'u2', name: 'Javier Muñoz', activeLoans: 2 },
        ],
        error: null,
      },
    };

    expect(selectUsersFiltered(state)).toEqual([
      { id: 'u1', name: 'Camila Rojas', activeLoans: 1 },
    ]);
  });

  it('returns all sorted users when search is empty', () => {
    const state = {
      filters: { genre: null, search: '  ' },
      users: {
        status: 'succeeded',
        items: [
          { id: 'u2', name: 'Zoe', activeLoans: 0 },
          { id: 'u1', name: 'Ana', activeLoans: 1 },
        ],
        error: null,
      },
    };

    expect(selectUsersFiltered(state).map((user) => user.name)).toEqual(['Ana', 'Zoe']);
  });

  it('returns an empty list when nothing matches', () => {
    const state = {
      filters: { genre: null, search: 'xyz' },
      users: {
        status: 'succeeded',
        items: [{ id: 'u1', name: 'Camila Rojas', activeLoans: 1 }],
        error: null,
      },
    };

    expect(selectUsersFiltered(state)).toEqual([]);
  });

  it('memoizes the filtered users for the same state', () => {
    const state = {
      filters: { genre: null, search: 'a' },
      users: {
        status: 'succeeded',
        items: [{ id: 'u1', name: 'Ana', activeLoans: 0 }],
        error: null,
      },
    };

    expect(selectUsersFiltered(state)).toBe(selectUsersFiltered(state));
  });

  it('updates the filtered list when search changes without refetching', async () => {
    const store = createAppStore();
    await store.dispatch(fetchUsers());
    const before = selectUsersFiltered(store.getState());

    store.dispatch(searchChanged('Ignacio'));

    expect(selectUsersFiltered(store.getState())).toEqual([
      expect.objectContaining({ name: 'Ignacio Fuentes' }),
    ]);
    expect(selectUsersFiltered(store.getState())).not.toBe(before);
  });

});
