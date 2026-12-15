import { books } from '../data/books';

async function queryGraphql(operationName, query, variables = {}) {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ operationName, query, variables }),
  });
  return response.json();
}

const booksByGenreQuery = `
  query BooksByGenre($genre: String, $limit: Int) {
    booksByGenre(genre: $genre, limit: $limit) {
      genre
      total
      books {
        isbn
        title
        author
        copies { total borrowed available }
        activeLoans { loanDate dueDate user { id name } }
      }
    }
  }
`;

describe('The BooksByGenre Handler', () => {
  it('returns books of a genre with copies and active loans', async () => {
    const body = await queryGraphql('BooksByGenre', booksByGenreQuery, { genre: 'ciencia' });

    expect(body.errors).toBeUndefined();
    expect(body.data.booksByGenre.genre).toBe('ciencia');
    expect(body.data.booksByGenre.total).toBe(3);
    expect(body.data.booksByGenre.books).toHaveLength(3);
    body.data.booksByGenre.books.forEach(function assertBook(book) {
      expect(typeof book.isbn).toBe('string');
      expect(typeof book.title).toBe('string');
      expect(typeof book.author).toBe('string');
      expect(book.copies).toEqual({
        total: expect.any(Number),
        borrowed: expect.any(Number),
        available: expect.any(Number),
      });
      expect(Array.isArray(book.activeLoans)).toBe(true);
      book.activeLoans.forEach(function assertLoan(loan) {
        expect(typeof loan.loanDate).toBe('string');
        expect(typeof loan.dueDate).toBe('string');
        expect(typeof loan.user.id).toBe('string');
        expect(typeof loan.user.name).toBe('string');
      });
    });
  });

  it('limits fiction to ten books while reporting the genre total', async () => {
    const fictionTotal = books.filter(function isFiction(book) {
      return book.genre === 'ficcion';
    }).length;
    const body = await queryGraphql('BooksByGenre', booksByGenreQuery, { genre: 'ficcion' });

    expect(body.data.booksByGenre.books).toHaveLength(10);
    expect(body.data.booksByGenre.total).toBe(fictionTotal);
    expect(body.data.booksByGenre.total).toBeGreaterThan(10);
  });

  it('respects an explicit limit', async () => {
    const body = await queryGraphql('BooksByGenre', booksByGenreQuery, {
      genre: 'ficcion',
      limit: 3,
    });

    expect(body.data.booksByGenre.books).toHaveLength(3);
    expect(body.data.booksByGenre.total).toBeGreaterThan(3);
  });

  it('answers an empty list without errors for a genre without books', async () => {
    const body = await queryGraphql('BooksByGenre', booksByGenreQuery, { genre: 'ensayo' });

    expect(body.errors).toBeUndefined();
    expect(body.data.booksByGenre).toEqual({ genre: 'ensayo', total: 0, books: [] });
  });

  it('returns graphql errors for an unknown genre', async () => {
    const body = await queryGraphql('BooksByGenre', booksByGenreQuery, { genre: 'no-existe' });

    expect(body.errors).toEqual([
      expect.objectContaining({ message: expect.stringMatching(/género/i) }),
    ]);
  });
});

const bookDetailQuery = `
  query BookDetail($isbn: String!) {
    book(isbn: $isbn) {
      isbn
      title
      author
      copies { total borrowed available }
      activeLoans { loanDate dueDate user { id name } }
      loanHistory { loanDate dueDate returnedAt user { id name } }
    }
  }
`;

describe('The BookDetail Handler', () => {
  it('returns a book with active loans and history', async () => {
    const body = await queryGraphql('BookDetail', bookDetailQuery, { isbn: '9788412345674' });

    expect(body.errors).toBeUndefined();
    expect(body.data.book.isbn).toBe('9788412345674');
    expect(body.data.book.title).toBe('La casa de los espejos');
    expect(body.data.book.copies).toEqual({
      total: expect.any(Number),
      borrowed: expect.any(Number),
      available: expect.any(Number),
    });
    expect(body.data.book.activeLoans).toEqual([]);
    expect(body.data.book.loanHistory).toHaveLength(1);
    expect(body.data.book.loanHistory[0].returnedAt).toBe('2025-11-20');
    expect(body.data.book.loanHistory[0].user.id).toBe('u1');
  });

  it('returns graphql errors for an unknown isbn', async () => {
    const body = await queryGraphql('BookDetail', bookDetailQuery, { isbn: '0000000000000' });

    expect(body.errors).toEqual([
      expect.objectContaining({ message: expect.stringMatching(/libro|isbn/i) }),
    ]);
  });
});

describe('The Catalog GraphQL Simulated Failures', () => {
  const originalEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    localStorage.clear();
  });

  it('fails BooksByGenre when mockFail asks for it outside production', async () => {
    process.env.NODE_ENV = 'development';
    localStorage.setItem('mockFail', 'booksByGenre');

    const body = await queryGraphql('BooksByGenre', booksByGenreQuery, { genre: 'ciencia' });

    expect(body.errors).toEqual([
      expect.objectContaining({ message: 'Error simulado del servidor.' }),
    ]);
  });

  it('fails BookDetail when mockFail asks for it outside production', async () => {
    process.env.NODE_ENV = 'development';
    localStorage.setItem('mockFail', 'bookDetail');

    const body = await queryGraphql('BookDetail', bookDetailQuery, { isbn: '9788412345674' });

    expect(body.errors).toEqual([
      expect.objectContaining({ message: 'Error simulado del servidor.' }),
    ]);
  });

  it('ignores mockFail for catalog graphql in production', async () => {
    process.env.NODE_ENV = 'production';
    localStorage.setItem('mockFail', 'booksByGenre');

    const body = await queryGraphql('BooksByGenre', booksByGenreQuery, { genre: 'ciencia' });

    expect(body.errors).toBeUndefined();
    expect(body.data.booksByGenre.total).toBe(3);
  });
});
