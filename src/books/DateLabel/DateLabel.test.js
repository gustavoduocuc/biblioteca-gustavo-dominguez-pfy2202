import { render, screen } from '@testing-library/react';
import { DateLabel } from './DateLabel';

describe('The Date Label', () => {
  it('renders an ISO date with datetime and readable text', () => {
    render(<DateLabel value="2026-01-05" />);

    const time = screen.getByText(/2026/);
    expect(time.tagName).toBe('TIME');
    expect(time).toHaveAttribute('datetime', '2026-01-05');
  });

  it('renders nothing useful when the value is null', () => {
    const { container } = render(<DateLabel value={null} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('falls back to the raw value when the date is invalid', () => {
    render(<DateLabel value="not-a-date" />);

    expect(screen.getByText('not-a-date')).toBeInTheDocument();
  });
});
