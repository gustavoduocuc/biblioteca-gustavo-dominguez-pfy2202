function findBook(books, isbn) {
  return books.find(function matches(book) {
    return book.isbn === isbn;
  });
}

function toLoanWithBook(loan, books) {
  const book = findBook(books, loan.isbn);
  return {
    loanDate: loan.loanDate,
    dueDate: loan.dueDate,
    returnedAt: loan.returnedAt,
    book: { isbn: book.isbn, title: book.title, author: book.author },
  };
}

export function loansForUser(userId, loans, books) {
  const forUser = loans.filter(function matchesUser(loan) {
    return loan.userId === userId;
  });

  return {
    activeLoans: forUser
      .filter(function isActive(loan) {
        return loan.returnedAt === null;
      })
      .map(function mapActive(loan) {
        return toLoanWithBook(loan, books);
      }),
    loanHistory: forUser
      .filter(function isReturned(loan) {
        return loan.returnedAt !== null;
      })
      .map(function mapHistory(loan) {
        return toLoanWithBook(loan, books);
      }),
  };
}
