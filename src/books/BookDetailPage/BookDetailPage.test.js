import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, HttpResponse } from 'msw';
import { graphqlFailsWith, neverResponds } from '../../mocks/scenarios';
import { server } from '../../mocks/server';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The Book Detail Page', () => {
  it('shows a loading message while the book is pending', async () => {
    server.use(neverResponds('BookDetail'));
    renderWithProviders({ path: '/libros/9788412345674' });

    expect(await screen.findByRole('status')).toHaveTextContent(/Cargando libro/i);
  });

  it('shows an error and retries', async () => {
    server.use(graphqlFailsWith('BookDetail', 'No se pudo cargar el libro.'));
    renderWithProviders({ path: '/libros/9788412345674' });

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar el libro.');
    server.resetHandlers();
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    await waitFor(function assertTitle() {
      expect(screen.getByRole('heading', { name: 'La casa de los espejos' })).toBeInTheDocument();
    });
  });

  it('shows a not found message for an unknown isbn', async () => {
    renderWithProviders({ path: '/libros/0000000000000' });

    expect(await screen.findByText('No encontramos ese libro.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver a libros' })).toHaveAttribute('href', '/libros');
  });

  it('shows active loans, history, dates and a user link', async () => {
    renderWithProviders({ path: '/libros/9788412345674' });

    expect(await screen.findByRole('heading', { name: 'La casa de los espejos' })).toBeInTheDocument();
    expect(screen.getByText('ISBN 9788412345674')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Préstamos activos' })).toBeInTheDocument();
    expect(screen.getByText(/Nadie tiene una copia prestada hoy/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Historial' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Camila Rojas' })).toHaveAttribute('href', '/usuarios/u1');
    expect(screen.getByText(/20 nov 2025|20 nov\. 2025/i)).toBeInTheDocument();
  });

  it('opens from the catalog list', async () => {
    renderWithProviders({ path: '/libros?genero=ciencia' });

    await userEvent.click(await screen.findByRole('link', { name: /Átomos en movimiento/i }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Átomos en movimiento' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Préstamos activos' })).toBeInTheDocument();
  });

  it('lists active loans and an empty history message', async () => {
    renderWithProviders({ path: '/libros/9788412345681' });

    expect(await screen.findByRole('heading', { name: 'Noches de papel' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Javier Muñoz' })).toHaveAttribute('href', '/usuarios/u2');
    expect(screen.getByText(/Aún no hay préstamos devueltos/)).toBeInTheDocument();
  });

  it('shows not found when the book payload is missing', async () => {
    server.use(graphql.query('BookDetail', () => HttpResponse.json({ data: { book: null } })));
    renderWithProviders({ path: '/libros/9788412345674' });

    expect(await screen.findByText('No encontramos ese libro.')).toBeInTheDocument();
  });
});
