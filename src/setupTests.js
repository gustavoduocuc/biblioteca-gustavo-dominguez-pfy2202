import './testing/polyfills';
import { webcrypto } from 'crypto';
import '@testing-library/jest-dom';
import { server } from './mocks/server';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

if (typeof global.crypto === 'undefined') {
  global.crypto = webcrypto;
}

afterEach(() => {
  localStorage.clear();
});
