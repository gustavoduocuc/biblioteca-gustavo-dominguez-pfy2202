import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The Coming Soon Page', () => {
  it('announces that the books section is coming soon', async () => {
    renderWithProviders({ path: '/libros' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Libros' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Esta sección estará disponible próximamente.');
  });

  it('announces that the users section is coming soon', async () => {
    renderWithProviders({ path: '/usuarios' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Usuarios' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Esta sección estará disponible próximamente.');
  });

  it('offers a way back to Inicio', async () => {
    renderWithProviders({ path: '/libros' });

    expect(await screen.findByRole('link', { name: 'Volver a Inicio' })).toHaveAttribute('href', '/');
  });
});
