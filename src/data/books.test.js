import { isValidIsbn13 } from '../domain/isbn';
import { books } from './books';
import { genres } from './genres';

describe('The Books Seed', () => {
  it('gives every book the required fields', () => {
    books.forEach(function assertBook(book) {
      expect(book).toEqual(
        expect.objectContaining({
          isbn: expect.any(String),
          title: expect.any(String),
          author: expect.any(String),
          genre: expect.any(String),
          totalCopies: expect.any(Number),
        })
      );
      expect(book.totalCopies).toBeGreaterThan(0);
    });
  });

  it('uses valid ISBN-13 values with unique codes', () => {
    const isbns = books.map(function isbnOf(book) {
      return book.isbn;
    });

    isbns.forEach(function assertIsbn(isbn) {
      expect(isValidIsbn13(isbn)).toBe(true);
    });
    expect(new Set(isbns).size).toBe(isbns.length);
  });

  it('references known genres and leaves essay without books', () => {
    const genreIds = new Set(
      genres.map(function idOf(genre) {
        return genre.id;
      })
    );
    const usedGenres = new Set(
      books.map(function genreOf(book) {
        return book.genre;
      })
    );

    usedGenres.forEach(function assertKnown(genre) {
      expect(genreIds.has(genre)).toBe(true);
    });
    expect(usedGenres.has('ensayo')).toBe(false);
  });

  it('gives fiction more than ten books', () => {
    const fictionCount = books.filter(function isFiction(book) {
      return book.genre === 'ficcion';
    }).length;

    expect(fictionCount).toBeGreaterThan(10);
  });
});
