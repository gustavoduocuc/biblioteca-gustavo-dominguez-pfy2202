import { getJson } from './httpClient';

export function getUsers(options = {}) {
  return getJson('/api/users', options);
}
