import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { BookCard } from './BookCard';

const lentBook = {
  isbn: '9788412345681',
  title: 'Noches de papel',
  author: 'Martín Soto',
  copies: { total: 2, borrowed: 1, available: 1 },
  activeLoans: [{ loanDate: '2026-01-10', dueDate: '2026-01-31', user: { id: 'u2', name: 'Javier Muñoz' } }],
};

describe('The Book Card', () => {
  it('labels who has the book today', () => {
    render(
      <MemoryRouter>
        <BookCard book={lentBook} />
      </MemoryRouter>
    );

    expect(screen.getByText('Prestado hoy a')).toBeInTheDocument();
  });

  it('omits the borrowers section when nobody has the book', () => {
    render(
      <MemoryRouter>
        <BookCard book={{ ...lentBook, copies: { total: 2, borrowed: 0, available: 2 }, activeLoans: [] }} />
      </MemoryRouter>
    );

    expect(screen.queryByText('Prestado hoy a')).not.toBeInTheDocument();
  });

  it('shows title, author, isbn, copies and borrower links', () => {
    render(
      <MemoryRouter>
        <BookCard
          book={{
            isbn: '9788412345674',
            title: 'La casa de los espejos',
            author: 'Elena Ríos',
            copies: { total: 3, borrowed: 1, available: 2 },
            activeLoans: [
              {
                loanDate: '2026-01-05',
                dueDate: '2026-01-26',
                user: { id: 'u1', name: 'Camila Rojas' },
              },
            ],
          }}
        />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'La casa de los espejos' })).toBeInTheDocument();
    expect(screen.getByText('Elena Ríos')).toBeInTheDocument();
    expect(screen.getByText('ISBN 9788412345674')).toBeInTheDocument();
    expect(screen.getByText(/Prestadas 1/)).toBeInTheDocument();
    expect(screen.getByText(/Disponibles 2/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /copias/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /La casa de los espejos/i })).toHaveAttribute(
      'href',
      '/libros/9788412345674'
    );
    expect(screen.getByRole('link', { name: 'Camila Rojas' })).toHaveAttribute('href', '/usuarios/u1');
  });

  it('keeps the borrower link outside the book link', () => {
    render(
      <MemoryRouter>
        <BookCard
          book={{
            isbn: '9788412345674',
            title: 'La casa de los espejos',
            author: 'Elena Ríos',
            copies: { total: 3, borrowed: 1, available: 2 },
            activeLoans: [
              {
                loanDate: '2026-01-05',
                dueDate: '2026-01-26',
                user: { id: 'u1', name: 'Camila Rojas' },
              },
            ],
          }}
        />
      </MemoryRouter>
    );

    const bookLink = screen.getByRole('link', { name: /La casa de los espejos/i });
    const borrowerLink = screen.getByRole('link', { name: 'Camila Rojas' });
    expect(bookLink.contains(borrowerLink)).toBe(false);
  });
});
