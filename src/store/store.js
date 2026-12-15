import { configureStore } from '@reduxjs/toolkit';
import { catalogReducer } from '../catalog/catalogSlice';
import { filtersReducer } from '../filters/filtersSlice';
import { usersReducer } from '../users/usersSlice';

export function createAppStore(preloadedState) {
  return configureStore({
    reducer: {
      filters: filtersReducer,
      catalog: catalogReducer,
      users: usersReducer,
    },
    preloadedState,
  });
}
