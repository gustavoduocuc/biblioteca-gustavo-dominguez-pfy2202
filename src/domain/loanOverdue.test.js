import { isLoanOverdue } from './loanOverdue';

describe('isLoanOverdue', () => {
  it('is overdue when the due date is before the reference date', () => {
    expect(isLoanOverdue('2026-01-26', '2026-12-15')).toBe(true);
  });

  it('is not overdue when the due date equals the reference date', () => {
    expect(isLoanOverdue('2026-12-15', '2026-12-15')).toBe(false);
  });

  it('is not overdue when the due date is after the reference date', () => {
    expect(isLoanOverdue('2026-12-20', '2026-12-15')).toBe(false);
  });
});
