import { render, screen } from '@testing-library/react';
import { CopyStatus } from './CopyStatus';

describe('The Copy Status', () => {
  it('shows borrowed and available amounts with a visual indicator', () => {
    render(<CopyStatus copies={{ total: 3, borrowed: 1, available: 2 }} />);

    expect(screen.getByText(/Prestadas 1/)).toBeInTheDocument();
    expect(screen.getByText(/Disponibles 2/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /copias/i })).toBeInTheDocument();
  });

  it('shows all copies borrowed', () => {
    render(<CopyStatus copies={{ total: 2, borrowed: 2, available: 0 }} />);

    expect(screen.getByText(/Prestadas 2/)).toBeInTheDocument();
    expect(screen.getByText(/Disponibles 0/)).toBeInTheDocument();
  });

  it('shows all copies available', () => {
    render(<CopyStatus copies={{ total: 4, borrowed: 0, available: 4 }} />);

    expect(screen.getByText(/Prestadas 0/)).toBeInTheDocument();
    expect(screen.getByText(/Disponibles 4/)).toBeInTheDocument();
  });

  it('treats zero total copies as an empty bar', () => {
    render(<CopyStatus copies={{ total: 0, borrowed: 0, available: 0 }} />);

    expect(screen.getByRole('img', { name: /copias/i })).toBeInTheDocument();
    expect(screen.getByText(/Prestadas 0/)).toBeInTheDocument();
  });
});
