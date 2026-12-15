async function queryGraphql(operationName, query, variables = {}) {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ operationName, query, variables }),
  });
  return response.json();
}

const userLoansQuery = `
  query UserLoans($id: ID!) {
    user(id: $id) {
      id
      name
      loans {
        loanDate
        dueDate
        returnedAt
        book { isbn title author }
      }
    }
  }
`;

describe('The UserLoans Handler', () => {
  it('returns a user with active and returned loans including the book', async () => {
    const body = await queryGraphql('UserLoans', userLoansQuery, { id: 'u1' });

    expect(body.errors).toBeUndefined();
    expect(body.data.user.id).toBe('u1');
    expect(body.data.user.name).toBe('Camila Rojas');
    expect(body.data.user.loans.length).toBeGreaterThanOrEqual(2);

    const active = body.data.user.loans.filter(function isActive(loan) {
      return loan.returnedAt === null;
    });
    const returned = body.data.user.loans.filter(function isReturned(loan) {
      return loan.returnedAt !== null;
    });

    expect(active.length).toBeGreaterThanOrEqual(1);
    expect(returned.length).toBeGreaterThanOrEqual(1);
    active.concat(returned).forEach(function assertLoan(loan) {
      expect(typeof loan.loanDate).toBe('string');
      expect(typeof loan.dueDate).toBe('string');
      expect(typeof loan.book.isbn).toBe('string');
      expect(typeof loan.book.title).toBe('string');
      expect(typeof loan.book.author).toBe('string');
    });
    expect(returned[0].returnedAt).toBe('2025-11-20');
  });

  it('answers an empty loans list without errors for a user without loans', async () => {
    const body = await queryGraphql('UserLoans', userLoansQuery, { id: 'u8' });

    expect(body.errors).toBeUndefined();
    expect(body.data.user).toEqual({
      id: 'u8',
      name: 'Ignacio Fuentes',
      loans: [],
    });
  });

  it('returns graphql errors for an unknown user id', async () => {
    const body = await queryGraphql('UserLoans', userLoansQuery, { id: 'u-missing' });

    expect(body.errors).toEqual([
      expect.objectContaining({ message: expect.stringMatching(/persona|usuario/i) }),
    ]);
  });
});

describe('The UserLoans Simulated Failures', () => {
  const originalEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    localStorage.clear();
  });

  it('fails UserLoans when mockFail asks for it outside production', async () => {
    process.env.NODE_ENV = 'development';
    localStorage.setItem('mockFail', 'userLoans');

    const body = await queryGraphql('UserLoans', userLoansQuery, { id: 'u1' });

    expect(body.errors).toEqual([
      expect.objectContaining({ message: 'Error simulado del servidor.' }),
    ]);
  });

  it('ignores mockFail for UserLoans in production', async () => {
    process.env.NODE_ENV = 'production';
    localStorage.setItem('mockFail', 'userLoans');

    const body = await queryGraphql('UserLoans', userLoansQuery, { id: 'u8' });

    expect(body.errors).toBeUndefined();
    expect(body.data.user.loans).toEqual([]);
  });
});
