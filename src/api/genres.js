import { getJson } from './httpClient';

export function getGenres(options = {}) {
  return getJson('/api/genres', options);
}
