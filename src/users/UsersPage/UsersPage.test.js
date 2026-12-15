import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The Users Page', () => {
  it('lists the users with their active loans', async () => {
    renderWithProviders({ path: '/usuarios' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Usuarios' })).toBeInTheDocument();
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('Ignacio Fuentes')).toBeInTheDocument();
  });
});
