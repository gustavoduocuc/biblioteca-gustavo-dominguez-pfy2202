import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { BorrowerList } from './BorrowerList';

describe('The Borrower List', () => {
  it('links each borrower to their detail page', () => {
    render(
      <MemoryRouter>
        <BorrowerList
          activeLoans={[
            { loanDate: '2026-01-05', dueDate: '2026-01-26', user: { id: 'u1', name: 'Camila Rojas' } },
            { loanDate: '2026-01-06', dueDate: '2026-01-27', user: { id: 'u2', name: 'Javier Muñoz' } },
          ]}
        />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: 'Camila Rojas' })).toHaveAttribute('href', '/usuarios/u1');
    expect(screen.getByRole('link', { name: 'Javier Muñoz' })).toHaveAttribute('href', '/usuarios/u2');
  });

  it('renders nothing when there are no borrowers', () => {
    const { container } = render(
      <MemoryRouter>
        <BorrowerList activeLoans={[]} />
      </MemoryRouter>
    );

    expect(container).toBeEmptyDOMElement();
  });
});
