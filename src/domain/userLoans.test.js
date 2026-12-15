import { loansForUser } from './userLoans';

describe('loansForUser', () => {
  const books = [
    { isbn: '9788412345681', title: 'El faro', author: 'Ana Pérez' },
    { isbn: '9788412345674', title: 'Mapas', author: 'Luis Soto' },
  ];

  it('returns active loans with the resolved book', () => {
    const loans = [
      {
        isbn: '9788412345681',
        userId: 'u2',
        loanDate: '2026-01-10',
        dueDate: '2026-01-31',
        returnedAt: null,
      },
    ];

    expect(loansForUser('u2', loans, books)).toEqual({
      activeLoans: [
        {
          loanDate: '2026-01-10',
          dueDate: '2026-01-31',
          returnedAt: null,
          book: { isbn: '9788412345681', title: 'El faro', author: 'Ana Pérez' },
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

    expect(loansForUser('u1', loans, books)).toEqual({
      activeLoans: [],
      loanHistory: [
        {
          loanDate: '2025-11-01',
          dueDate: '2025-11-22',
          returnedAt: '2025-11-20',
          book: { isbn: '9788412345674', title: 'Mapas', author: 'Luis Soto' },
        },
      ],
    });
  });

  it('ignores loans of other users', () => {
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

    expect(loansForUser('u2', loans, books).loanHistory).toEqual([]);
    expect(loansForUser('u2', loans, books).activeLoans).toHaveLength(1);
  });

  it('returns empty lists when the user has no loans', () => {
    expect(loansForUser('u8', [], books)).toEqual({
      activeLoans: [],
      loanHistory: [],
    });
  });
});
