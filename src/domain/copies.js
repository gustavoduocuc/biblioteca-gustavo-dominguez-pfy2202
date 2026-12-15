import { getActiveLoans } from './loans';

export function getCopyStatus(book, loans) {
  const borrowed = getActiveLoans(loans).filter(function matchesBook(loan) {
    return loan.isbn === book.isbn;
  }).length;
  const total = book.totalCopies;

  return {
    total,
    borrowed,
    available: total - borrowed,
  };
}
