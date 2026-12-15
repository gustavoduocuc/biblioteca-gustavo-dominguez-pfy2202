import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { ActiveLoansPanel } from './ActiveLoansPanel';

const loans = [
  {
    loanDate: '2026-01-05',
    dueDate: '2026-01-26',
    returnedAt: null,
    book: { isbn: '9788412345759', title: 'Nudos', author: 'Elena Vargas' },
  },
];

describe('The Active Loans Panel', () => {
  it('shows an empty state when there are no active loans', () => {
    render(
      <MemoryRouter>
        <ActiveLoansPanel loans={[]} today="2026-12-15" />
      </MemoryRouter>
    );

    expect(screen.getByText('No tiene préstamos activos.')).toBeInTheDocument();
  });

  it('renders table and cards with the same loans', () => {
    render(
      <MemoryRouter>
        <ActiveLoansPanel loans={loans} today="2026-12-15" />
      </MemoryRouter>
    );

    expect(screen.getAllByRole('link', { name: 'Nudos' })).toHaveLength(2);
    expect(screen.getAllByText('Vencido')).toHaveLength(2);
  });
});
