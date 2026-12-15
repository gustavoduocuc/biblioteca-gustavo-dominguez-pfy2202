import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphqlFailsWith, neverResponds } from '../../mocks/scenarios';
import { server } from '../../mocks/server';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The User Detail Page', () => {
  it('shows a loading message while the user loans are pending', async () => {
    server.use(neverResponds('UserLoans'));
    renderWithProviders({ path: '/usuarios/u1' });

    expect(await screen.findByRole('status')).toHaveTextContent(/Cargando usuario/i);
  });

  it('shows an error and retries', async () => {
    server.use(graphqlFailsWith('UserLoans', 'No se pudieron cargar los préstamos.'));
    renderWithProviders({ path: '/usuarios/u1' });

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los préstamos.');
    server.resetHandlers();
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    await waitFor(function assertData() {
      expect(screen.getByRole('heading', { level: 1, name: 'Camila Rojas' })).toBeInTheDocument();
    });
  });

  it('shows not found for an unknown user', async () => {
    renderWithProviders({ path: '/usuarios/u-missing' });

    expect(await screen.findByText('No encontramos a esa persona.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver a usuarios' })).toHaveAttribute('href', '/usuarios');
  });

  it('shows active loans and history with dates', async () => {
    renderWithProviders({ path: '/usuarios/u1' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Camila Rojas' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Préstamos activos' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Historial' })).toBeInTheDocument();
    expect(screen.getAllByText('Vencido').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/2025|2026/).length).toBeGreaterThan(0);
  });
});
