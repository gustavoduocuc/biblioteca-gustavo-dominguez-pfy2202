import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { neverResponds, restFailsWith, restRespondsEmpty } from '../../mocks/scenarios';
import { server } from '../../mocks/server';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The Users Page', () => {
  it('shows a loading message while users are pending', async () => {
    server.use(neverResponds('/api/users'));
    renderWithProviders({ path: '/usuarios' });

    expect(await screen.findByRole('status')).toHaveTextContent(/Cargando usuarios/i);
  });

  it('lists the users with their active loans', async () => {
    renderWithProviders({ path: '/usuarios' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Usuarios' })).toBeInTheDocument();
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('Ignacio Fuentes')).toBeInTheDocument();
    expect(screen.getByLabelText('Buscar por nombre')).toBeInTheDocument();
  });

  it('shows an empty state when there are no users', async () => {
    server.use(restRespondsEmpty('/api/users'));
    renderWithProviders({ path: '/usuarios' });

    expect(await screen.findByText('No hay usuarios para mostrar.')).toBeInTheDocument();
  });

  it('shows an error and retries', async () => {
    server.use(restFailsWith('/api/users', 500, 'No se pudieron cargar los usuarios.'));
    renderWithProviders({ path: '/usuarios' });

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los usuarios.');
    server.resetHandlers();
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    await waitFor(function assertData() {
      expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    });
  });

  it('filters the list by name search', async () => {
    renderWithProviders({ path: '/usuarios' });
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();

    await userEvent.type(screen.getByLabelText('Buscar por nombre'), 'Ignacio');

    expect(screen.getByText('Ignacio Fuentes')).toBeInTheDocument();
    expect(screen.queryByText('Camila Rojas')).not.toBeInTheDocument();
  });

  it('shows empty when the search matches nobody', async () => {
    renderWithProviders({ path: '/usuarios' });
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();

    await userEvent.type(screen.getByLabelText('Buscar por nombre'), 'zzzz');

    expect(await screen.findByText('No hay usuarios para mostrar.')).toBeInTheDocument();
  });

  it('opens the user detail when a user is activated', async () => {
    renderWithProviders({ path: '/usuarios' });
    await userEvent.click(await screen.findByRole('link', { name: /Camila Rojas/i }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Camila Rojas' })).toBeInTheDocument();
  });
});
