import { getBooks } from './books';
import { getGenres } from './genres';
import { getUsers } from './users';

describe('The Library API', () => {
  it('loads genres with an abort signal', async () => {
    const controller = new AbortController();

    const genres = await getGenres({ signal: controller.signal });

    expect(genres).toHaveLength(7);
  });

  it('loads books for a genre', async () => {
    const response = await getBooks({ genre: 'ciencia', signal: undefined });

    expect(response.genre).toBe('ciencia');
    expect(response.books.length).toBeGreaterThan(0);
  });

  it('loads users', async () => {
    const response = await getUsers();

    expect(response).toHaveLength(8);
  });
});
