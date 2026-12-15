import { render, screen } from '@testing-library/react';
import { IsbnTag } from './IsbnTag';

describe('The ISBN Tag', () => {
  it('shows the isbn with a label', () => {
    render(<IsbnTag isbn="9788412345674" />);

    expect(screen.getByText('ISBN 9788412345674')).toBeInTheDocument();
  });
});
