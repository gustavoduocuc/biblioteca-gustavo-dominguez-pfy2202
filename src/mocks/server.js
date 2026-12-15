import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Mismo conjunto de handlers que usa el navegador (browser.js).
export const server = setupServer(...handlers);
