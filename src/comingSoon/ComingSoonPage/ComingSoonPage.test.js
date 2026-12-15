import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { ComingSoonPage } from './ComingSoonPage';

describe('The Coming Soon Page', () => {
  it('announces that a section is coming soon', () => {
    render(
      <MemoryRouter>
        <ComingSoonPage title="Libros" />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Libros' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Esta sección estará disponible próximamente.');
  });

  it('offers a way back to Inicio', () => {
    render(
      <MemoryRouter>
        <ComingSoonPage title="Usuarios" />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: 'Volver a Inicio' })).toHaveAttribute('href', '/');
  });
});
