import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { ActiveLoansTable } from './ActiveLoansTable';

const loans = [
  {
    loanDate: '2026-01-05',
    dueDate: '2026-01-26',
    returnedAt: null,
    book: { isbn: '9788412345759', title: 'Nudos', author: 'Elena Vargas' },
  },
];

describe('The Active Loans Table', () => {
  it('shows title, author, isbn, loan and due dates with a book link', () => {
    render(
      <MemoryRouter>
        <ActiveLoansTable loans={loans} today="2026-01-10" />
      </MemoryRouter>
    );

    expect(screen.getByRole('columnheader', { name: 'Título' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Nudos' })).toHaveAttribute(
      'href',
      '/libros/9788412345759'
    );
    expect(screen.getByText('Elena Vargas')).toBeInTheDocument();
    expect(screen.getByText(/ISBN 9788412345759/)).toBeInTheDocument();
    expect(screen.queryByText('Vencido')).not.toBeInTheDocument();
  });

  it('marks overdue loans with text', () => {
    render(
      <MemoryRouter>
        <ActiveLoansTable loans={loans} today="2026-12-15" />
      </MemoryRouter>
    );

    expect(screen.getByText('Vencido')).toBeInTheDocument();
  });
});
