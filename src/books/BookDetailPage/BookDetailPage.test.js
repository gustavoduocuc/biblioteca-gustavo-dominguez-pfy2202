import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The Book Detail Page', () => {
  it('shows a known book from the summary', async () => {
    renderWithProviders({ path: '/libros/9788420000015' });

    expect(await screen.findByRole('heading', { name: 'Átomos en movimiento' })).toBeInTheDocument();
    expect(screen.getByText('ISBN 9788420000015')).toBeInTheDocument();
  });

  it('shows a not found message for an unknown isbn', async () => {
    renderWithProviders({ path: '/libros/0000000000000' });

    expect(await screen.findByText('No encontramos ese libro.')).toBeInTheDocument();
  });
});
