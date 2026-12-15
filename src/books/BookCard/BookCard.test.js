import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { BookCard } from './BookCard';

describe('The Book Card', () => {
  it('shows title, author, isbn and copies', () => {
    render(
      <MemoryRouter>
        <BookCard
          book={{
            isbn: '9788412345674',
            title: 'La casa de los espejos',
            author: 'Elena Ríos',
            copies: { total: 3, borrowed: 1, available: 2 },
          }}
        />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'La casa de los espejos' })).toBeInTheDocument();
    expect(screen.getByText('Elena Ríos')).toBeInTheDocument();
    expect(screen.getByText('ISBN 9788412345674')).toBeInTheDocument();
    expect(screen.getByText(/Prestadas 1/)).toBeInTheDocument();
    expect(screen.getByText(/Disponibles 2/)).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/libros/9788412345674');
  });
});
