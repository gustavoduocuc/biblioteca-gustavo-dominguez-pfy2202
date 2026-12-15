import { getActiveLoans } from './loans';

describe('getActiveLoans', () => {
  const loans = [
    { id: 'a', returnedAt: null },
    { id: 'b', returnedAt: '2025-12-01' },
    { id: 'c', returnedAt: null },
  ];

  it('keeps only loans without a return date', () => {
    expect(getActiveLoans(loans)).toEqual([
      { id: 'a', returnedAt: null },
      { id: 'c', returnedAt: null },
    ]);
  });

  it('returns an empty list when there are no loans', () => {
    expect(getActiveLoans([])).toEqual([]);
  });

  it('returns an empty list when every loan was returned', () => {
    expect(getActiveLoans([{ id: 'b', returnedAt: '2025-12-01' }])).toEqual([]);
  });
});
