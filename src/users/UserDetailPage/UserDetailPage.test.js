import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The User Detail Page', () => {
  it('shows a known user', async () => {
    renderWithProviders({ path: '/usuarios/u1' });

    expect(await screen.findByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument();
  });

  it('shows a not found message for an unknown user', async () => {
    renderWithProviders({ path: '/usuarios/u99' });

    expect(await screen.findByText('No encontramos a esa persona.')).toBeInTheDocument();
  });
});
