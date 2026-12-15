import { restFailsWith, restRespondsEmpty } from '../mocks/scenarios';
import { server } from '../mocks/server';
import { createAppStore } from '../store/store';
import { fetchUsers, selectUsersSorted } from './usersSlice';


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

});
