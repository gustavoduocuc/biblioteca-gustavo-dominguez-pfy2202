import { loansForBook } from './bookLoans';

describe('loansForBook', () => {
  const users = [
    { id: 'u1', name: 'Camila Rojas' },
    { id: 'u2', name: 'Javier Muñoz' },
  ];

  it('returns active loans with the resolved user', () => {
    const loans = [
      {
        isbn: '9788412345681',
        userId: 'u2',
        loanDate: '2026-01-10',
        dueDate: '2026-01-31',
        returnedAt: null,
      },
    ];

    expect(loansForBook('9788412345681', loans, users)).toEqual({
      activeLoans: [
        {
          loanDate: '2026-01-10',
          dueDate: '2026-01-31',
          user: { id: 'u2', name: 'Javier Muñoz' },
        },
      ],
      loanHistory: [],
    });
  });

  it('puts returned loans in history with returnedAt', () => {
    const loans = [
      {
        isbn: '9788412345674',
        userId: 'u1',
        loanDate: '2025-11-01',
        dueDate: '2025-11-22',
        returnedAt: '2025-11-20',
      },
    ];

    expect(loansForBook('9788412345674', loans, users)).toEqual({
      activeLoans: [],
      loanHistory: [
        {
          loanDate: '2025-11-01',
          dueDate: '2025-11-22',
          returnedAt: '2025-11-20',
          user: { id: 'u1', name: 'Camila Rojas' },
        },
      ],
    });
  });

  it('ignores loans of other books', () => {
    const loans = [
      {
        isbn: '9788412345681',
        userId: 'u2',
        loanDate: '2026-01-10',
        dueDate: '2026-01-31',
        returnedAt: null,
      },
      {
        isbn: '9788412345674',
        userId: 'u1',
        loanDate: '2025-11-01',
        dueDate: '2025-11-22',
        returnedAt: '2025-11-20',
      },
    ];

    expect(loansForBook('9788412345681', loans, users).loanHistory).toEqual([]);
    expect(loansForBook('9788412345681', loans, users).activeLoans).toHaveLength(1);
  });

  it('returns empty lists when the book has no loans', () => {
    expect(loansForBook('9789999999999', [], users)).toEqual({
      activeLoans: [],
      loanHistory: [],
    });
  });
});
