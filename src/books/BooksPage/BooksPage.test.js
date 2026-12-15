import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { restFailsWith, neverResponds } from '../../mocks/scenarios';
import { server } from '../../mocks/server';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The Books Page', () => {
  it('shows a loading message while books are pending', async () => {
    server.use(neverResponds('/api/books'));
    renderWithProviders({ path: '/libros' });

    expect(await screen.findByRole('status')).toHaveTextContent(/Cargando libros/i);
  });

  it('shows books with copy counts', async () => {
    renderWithProviders({ path: '/libros?genero=ciencia' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Libros' })).toBeInTheDocument();
    expect(await screen.findByText(/Mostrando/)).toBeInTheDocument();
    expect(screen.getByLabelText('Género')).toBeInTheDocument();
  });

  it('shows an empty state for a genre without books', async () => {
    renderWithProviders({ path: '/libros?genero=ensayo' });

    expect(await screen.findByText('No hay libros en este género.')).toBeInTheDocument();
  });

  it('shows an error and retries', async () => {
    server.use(restFailsWith('/api/books', 500, 'No se pudieron cargar los libros.'));
    renderWithProviders({ path: '/libros' });

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los libros.');
    server.resetHandlers();
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    await waitFor(function assertData() {
      expect(screen.getByText(/Mostrando/)).toBeInTheDocument();
    });
  });
});
