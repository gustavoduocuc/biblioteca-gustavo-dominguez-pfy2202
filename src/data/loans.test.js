import { books } from './books';
import { loans } from './loans';
import { users } from './users';

describe('The Loans Seed', () => {
  const bookByIsbn = new Map(
    books.map(function entry(book) {
      return [book.isbn, book];
    })
  );
  const userIds = new Set(
    users.map(function idOf(user) {
      return user.id;
    })
  );

  it('references known books and users with valid dates', () => {
    loans.forEach(function assertLoan(loan) {
      expect(bookByIsbn.has(loan.isbn)).toBe(true);
      expect(userIds.has(loan.userId)).toBe(true);
      expect(loan.dueDate >= loan.loanDate).toBe(true);
      expect(loan.returnedAt === null || typeof loan.returnedAt === 'string').toBe(true);
    });
  });

  it('includes active and returned loans', () => {
    const hasActive = loans.some(function isActive(loan) {
      return loan.returnedAt === null;
    });
    const hasReturned = loans.some(function isReturned(loan) {
      return loan.returnedAt !== null;
    });

    expect(hasActive).toBe(true);
    expect(hasReturned).toBe(true);
  });

  it('has one book with every copy on loan', () => {
    const fullyBorrowed = books.some(function isFullyBorrowed(book) {
      const borrowed = loans.filter(function matches(loan) {
        return loan.isbn === book.isbn && loan.returnedAt === null;
      }).length;
      return borrowed === book.totalCopies;
    });

    expect(fullyBorrowed).toBe(true);
  });

  it('has one user without loans', () => {
    const borrowers = new Set(
      loans.map(function userOf(loan) {
        return loan.userId;
      })
    );
    const withoutLoans = users.filter(function hasNoLoans(user) {
      return !borrowers.has(user.id);
    });

    expect(withoutLoans.length).toBeGreaterThanOrEqual(1);
  });
});
