import { getJson } from './httpClient';

export function getBooks(options = {}) {
  const params = new URLSearchParams();
  if (options.genre) {
    params.set('genre', options.genre);
  }
  if (options.limit) {
    params.set('limit', String(options.limit));
  }
  const query = params.toString();
  const path = query ? `/api/books?${query}` : '/api/books';
  return getJson(path, { signal: options.signal });
}
