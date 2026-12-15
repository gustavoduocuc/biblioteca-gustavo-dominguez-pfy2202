import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { isAbortError } from '../api/isAbortError';
import { getUsers } from '../api/users';
import { selectSearch } from '../filters/filtersSlice';

const initialState = {
  status: 'idle',
  items: [],
  error: null,
};

export const fetchUsers = createAsyncThunk('users/fetchUsers', async function loadUsers(_arg, thunkApi) {
  try {
    return await getUsers({ signal: thunkApi.signal });
  } catch (error) {
    if (isAbortError(error) || thunkApi.signal.aborted) {
      return thunkApi.rejectWithValue({ aborted: true });
    }
    return thunkApi.rejectWithValue({ message: error.message });
  }
});

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchUsers.pending, function markLoading(state) {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, function markSucceeded(state, action) {
        state.status = 'succeeded';
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, function markFailed(state, action) {
        if (action.meta.aborted || action.payload?.aborted) {
          return;
        }
        state.status = 'failed';
        state.error = action.payload?.message || action.error.message;
      });

  },
});

export const usersReducer = usersSlice.reducer;

export function selectUsersState(state) {
  return state.users;
}

export const selectUsersSorted = createSelector([selectUsersState], function sorted(users) {
  return [...users.items].sort(function byName(left, right) {
    return left.name.localeCompare(right.name, 'es');
  });
});

export const selectUsersFiltered = createSelector(
  [selectUsersSorted, selectSearch],
  function filtered(users, search) {
    const needle = search.trim().toLocaleLowerCase('es');
    if (!needle) {
      return users;
    }
    return users.filter(function matchesName(user) {
      return user.name.toLocaleLowerCase('es').includes(needle);
    });
  }
);
