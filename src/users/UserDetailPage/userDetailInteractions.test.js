import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('User detail interactions', () => {
  it('opens the book detail from an active loan', async () => {
    const view = renderWithProviders({ path: '/usuarios/u1' });

    const bookLink = await screen.findAllByRole('link', { name: 'Tierra de nadie' });
    await userEvent.click(bookLink[0]);

    expect(view.router.state.location.pathname).toMatch(/^\/libros\//);
  });

  it('shows the empty active loans state for a user without loans', async () => {
    renderWithProviders({ path: '/usuarios/u8' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Ignacio Fuentes' })).toBeInTheDocument();
    expect(screen.getByText('No tiene préstamos activos.')).toBeInTheDocument();
  });

  it('marks overdue loans when today is after the due date', async () => {
    renderWithProviders({ path: '/usuarios/u1' });

    expect((await screen.findAllByText('Vencido')).length).toBeGreaterThan(0);
  });
});
