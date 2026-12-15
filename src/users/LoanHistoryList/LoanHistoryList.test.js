import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { LoanHistoryList } from './LoanHistoryList';

describe('The Loan History List', () => {
  it('lists returned loans with a book link and dates', () => {
    render(
      <MemoryRouter>
        <LoanHistoryList
          loans={[
            {
              loanDate: '2025-11-01',
              dueDate: '2025-11-22',
              returnedAt: '2025-11-20',
              book: { isbn: '9788412345674', title: 'La casa de los espejos', author: 'Ana' },
            },
          ]}
        />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: 'La casa de los espejos' })).toHaveAttribute(
      'href',
      '/libros/9788412345674'
    );
    expect(screen.getByText('Ana')).toBeInTheDocument();
    expect(screen.getByText(/ISBN 9788412345674/)).toBeInTheDocument();
  });

  it('shows a quiet empty message when there is no history', () => {
    render(
      <MemoryRouter>
        <LoanHistoryList loans={[]} />
      </MemoryRouter>
    );

    expect(screen.getByText('Aún no hay préstamos devueltos.')).toBeInTheDocument();
  });
});
