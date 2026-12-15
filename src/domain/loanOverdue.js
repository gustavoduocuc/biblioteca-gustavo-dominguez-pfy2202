export function isLoanOverdue(dueDate, today) {
  return dueDate < today;
}
