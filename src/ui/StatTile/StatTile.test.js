import { render, screen } from '@testing-library/react';
import { StatTile } from './StatTile';

describe('The Stat Tile', () => {
  it('shows a label with its value', () => {
    render(
      <dl>
        <StatTile label="Duración" value="30 min" />
      </dl>
    );

    expect(screen.getByText('Duración')).toBeInTheDocument();
    expect(screen.getByText('30 min')).toBeInTheDocument();
  });
});
