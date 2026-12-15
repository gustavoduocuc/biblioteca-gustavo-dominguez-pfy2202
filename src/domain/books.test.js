import { booksByGenre } from './books';

describe('booksByGenre', () => {
  const books = [
    { isbn: '1', genre: 'ficcion' },
    { isbn: '2', genre: 'ficcion' },
    { isbn: '3', genre: 'ficcion' },
    { isbn: '4', genre: 'ciencia' },
  ];

  it('limits to ten books by default', () => {
    const many = Array.from({ length: 12 }, function makeBook(_, index) {
      return { isbn: String(index), genre: 'ficcion' };
    });

    expect(booksByGenre(many, 'ficcion')).toHaveLength(10);
  });

  it('respects an explicit limit', () => {
    expect(booksByGenre(books, 'ficcion', 2)).toEqual([
      { isbn: '1', genre: 'ficcion' },
      { isbn: '2', genre: 'ficcion' },
    ]);
  });

  it('returns an empty list for a genre without books', () => {
    expect(booksByGenre(books, 'ensayo')).toEqual([]);
  });

  it('returns an empty list for an unknown genre', () => {
    expect(booksByGenre(books, 'desconocido')).toEqual([]);
  });
});
