import { render, screen } from '@testing-library/react';
import { BrandLogo } from './BrandLogo';

describe('The Brand Logo', () => {
  it('exposes an accessible name when titled', () => {
    render(<BrandLogo title="Lecturas para Todos" />);

    expect(screen.getByRole('img', { name: 'Lecturas para Todos' })).toBeInTheDocument();
  });
});
