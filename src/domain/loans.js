export function getActiveLoans(loans) {
  return loans.filter(function isActive(loan) {
    return loan.returnedAt === null;
  });
}
