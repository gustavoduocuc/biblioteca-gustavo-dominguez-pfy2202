import { getJson } from '../api/httpClient';
import { books } from '../data/books';
import { genres } from '../data/genres';
import { users } from '../data/users';

describe('The Library REST Handlers', () => {
  const originalEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    localStorage.clear();
  });

  it('lists the genres', async () => {
    const response = await getJson('/api/genres');

    expect(response).toHaveLength(7);
    expect(response).toEqual(genres);
  });

  it('summarizes books of a genre with copy counts', async () => {
    const response = await getJson('/api/books?genre=ciencia');

    expect(response.genre).toBe('ciencia');
    expect(response.total).toBe(3);
    expect(response.books).toHaveLength(3);
    response.books.forEach(function assertBook(book) {
      expect(book).toEqual(
        expect.objectContaining({
          isbn: expect.any(String),
          title: expect.any(String),
          author: expect.any(String),
          genre: 'ciencia',
          copies: expect.objectContaining({
            total: expect.any(Number),
            borrowed: expect.any(Number),
            available: expect.any(Number),
          }),
        })
      );
    });
  });

  it('limits fiction to ten books while reporting the genre total', async () => {
    const fictionTotal = books.filter(function isFiction(book) {
      return book.genre === 'ficcion';
    }).length;
    const response = await getJson('/api/books?genre=ficcion');

    expect(response.books).toHaveLength(10);
    expect(response.total).toBe(fictionTotal);
    expect(response.total).toBeGreaterThan(10);
  });

  it('respects an explicit limit', async () => {
    const response = await getJson('/api/books?genre=ficcion&limit=3');

    expect(response.books).toHaveLength(3);
    expect(response.total).toBeGreaterThan(3);
  });

  it('answers an empty list for a genre without books', async () => {
    const response = await getJson('/api/books?genre=ensayo');

    expect(response).toEqual({ genre: 'ensayo', total: 0, books: [] });
  });

  it('returns the first books of the catalog when no genre is given', async () => {
    const response = await getJson('/api/books');

    expect(response.genre).toBeNull();
    expect(response.total).toBe(books.length);
    expect(response.books).toHaveLength(10);
  });

  it('lists users with their active loan counts', async () => {
    const response = await getJson('/api/users');

    expect(response).toHaveLength(8);
    expect(response).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 'u8', name: users[7].name, activeLoans: 0 }),
      ])
    );
  });

  it('fails genres when mockFail asks for it outside production', async () => {
    process.env.NODE_ENV = 'development';
    localStorage.setItem('mockFail', 'genres');

    await expect(getJson('/api/genres')).rejects.toMatchObject({
      message: 'Error simulado del servidor.',
      status: 500,
    });
  });

  it('fails books when mockFail asks for it outside production', async () => {
    process.env.NODE_ENV = 'development';
    localStorage.setItem('mockFail', 'books');

    await expect(getJson('/api/books')).rejects.toMatchObject({
      message: 'Error simulado del servidor.',
      status: 500,
    });
  });

  it('fails users when mockFail asks for it outside production', async () => {
    process.env.NODE_ENV = 'development';
    localStorage.setItem('mockFail', 'users');

    await expect(getJson('/api/users')).rejects.toMatchObject({
      message: 'Error simulado del servidor.',
      status: 500,
    });
  });

  it('ignores mockFail in production', async () => {
    process.env.NODE_ENV = 'production';
    localStorage.setItem('mockFail', 'books');

    const response = await getJson('/api/books?genre=ciencia');

    expect(response.books.length).toBeGreaterThan(0);
  });
});
