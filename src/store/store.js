import { configureStore } from '@reduxjs/toolkit';

// Todavía no hay dominios: cada etapa registra su slice aquí.
// Un reducer vacío evita la advertencia de combineReducers cuando no hay claves.
function rootReducer(state = {}) {
  return state;
}

export function createAppStore(preloadedState) {
  return configureStore({ reducer: rootReducer, preloadedState });
}
