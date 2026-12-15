import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { BookList } from './BookList';

describe('The Book List', () => {
  it('states how many books are shown of the genre total', () => {
    render(
      <MemoryRouter>
        <BookList
          total={12}
          items={[
            {
              isbn: '9788412345674',
              title: 'La casa de los espejos',
              author: 'Elena Ríos',
              copies: { total: 3, borrowed: 0, available: 3 },
            },
          ]}
        />
      </MemoryRouter>
    );

    expect(screen.getByText('Mostrando 1 de 12')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'La casa de los espejos' })).toBeInTheDocument();
  });
});
