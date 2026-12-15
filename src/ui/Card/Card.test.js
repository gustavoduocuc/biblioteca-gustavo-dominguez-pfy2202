import { render, screen } from '@testing-library/react';
import { Card } from './Card';

describe('The Card', () => {
  it('shows its content', () => {
    render(<Card>Rutina de fuerza</Card>);

    expect(screen.getByText('Rutina de fuerza')).toBeInTheDocument();
  });

  it('tells assistive technology when it is disabled', () => {
    render(<Card disabled>Archivada</Card>);

    expect(screen.getByText('Archivada')).toHaveAttribute('aria-disabled', 'true');
  });

  it('is not marked as disabled by default', () => {
    render(<Card>Disponible</Card>);

    expect(screen.getByText('Disponible')).not.toHaveAttribute('aria-disabled');
  });

  it('shows its content as the element it is asked to be', () => {
    render(<Card as="article">Rutina de fuerza</Card>);

    expect(screen.getByRole('article')).toHaveTextContent('Rutina de fuerza');
  });

  it('looks different when highlighted or disabled', () => {
    render(
      <>
        <Card>Normal</Card>
        <Card highlighted>Elegido</Card>
        <Card disabled>Archivada</Card>
      </>
    );

    const looks = ['Normal', 'Elegido', 'Archivada'].map((text) => screen.getByText(text).className);

    expect(new Set(looks).size).toBe(3);
  });

  it('keeps the classes it is given', () => {
    render(<Card className="mi-clase">Rutina de fuerza</Card>);

    expect(screen.getByText('Rutina de fuerza')).toHaveClass('mi-clase');
  });
});
