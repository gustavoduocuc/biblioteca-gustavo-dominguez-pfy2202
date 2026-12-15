import { getCopyStatus } from './copies';

describe('getCopyStatus', () => {
  const book = { isbn: '9788412345674', totalCopies: 3 };

  it('reports every copy available when there are no loans', () => {
    expect(getCopyStatus(book, [])).toEqual({ total: 3, borrowed: 0, available: 3 });
  });

  it('counts one active loan', () => {
    const loans = [{ isbn: book.isbn, returnedAt: null }];

    expect(getCopyStatus(book, loans)).toEqual({ total: 3, borrowed: 1, available: 2 });
  });

  it('ignores returned loans', () => {
    const loans = [{ isbn: book.isbn, returnedAt: '2025-11-20' }];

    expect(getCopyStatus(book, loans)).toEqual({ total: 3, borrowed: 0, available: 3 });
  });

  it('reports zero available when every copy is on loan', () => {
    const loans = [
      { isbn: book.isbn, returnedAt: null },
      { isbn: book.isbn, returnedAt: null },
      { isbn: book.isbn, returnedAt: null },
    ];

    expect(getCopyStatus(book, loans)).toEqual({ total: 3, borrowed: 3, available: 0 });
  });

  it('ignores loans of other books', () => {
    const loans = [
      { isbn: book.isbn, returnedAt: null },
      { isbn: '9788412345681', returnedAt: null },
    ];

    expect(getCopyStatus(book, loans)).toEqual({ total: 3, borrowed: 1, available: 2 });
  });
});
