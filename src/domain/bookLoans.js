function findUser(users, userId) {
  return users.find(function matches(user) {
    return user.id === userId;
  });
}

function toActiveLoan(loan, users) {
  const user = findUser(users, loan.userId);
  return {
    loanDate: loan.loanDate,
    dueDate: loan.dueDate,
    user: { id: user.id, name: user.name },
  };
}

function toHistoryLoan(loan, users) {
  const user = findUser(users, loan.userId);
  return {
    loanDate: loan.loanDate,
    dueDate: loan.dueDate,
    returnedAt: loan.returnedAt,
    user: { id: user.id, name: user.name },
  };
}

export function loansForBook(isbn, loans, users) {
  const forBook = loans.filter(function matchesIsbn(loan) {
    return loan.isbn === isbn;
  });

  return {
    activeLoans: forBook
      .filter(function isActive(loan) {
        return loan.returnedAt === null;
      })
      .map(function mapActive(loan) {
        return toActiveLoan(loan, users);
      }),
    loanHistory: forBook
      .filter(function isReturned(loan) {
        return loan.returnedAt !== null;
      })
      .map(function mapHistory(loan) {
        return toHistoryLoan(loan, users);
      }),
  };
}
