import { screen, waitFor } from '@testing-library/react';
import { graphqlFailsWith, neverResponds } from '../mocks/scenarios';
import { server } from '../mocks/server';
import { renderWithProviders } from '../testing/renderWithProviders';
import { useBookDetail } from './bookDetail';

function BookDetailProbe(props) {
  const remote = useBookDetail(props.isbn);

  if (remote.isLoading) {
    return <p role="status">loading</p>;
  }
  if (remote.errorMessage) {
    return <p role="alert">{remote.errorMessage}</p>;
  }
  if (!remote.book) {
    return <p>missing</p>;
  }
  return (
    <div>
      <p>{remote.book.title}</p>
      <p>history {remote.book.loanHistory.length}</p>
      <p>active {remote.book.activeLoans.length}</p>
    </div>
  );
}

describe('useBookDetail', () => {
  it('loads a book with active loans and history', async () => {
    renderWithProviders({ ui: <BookDetailProbe isbn="9788412345674" /> });

    expect(screen.getByRole('status')).toHaveTextContent('loading');
    expect(await screen.findByText('La casa de los espejos')).toBeInTheDocument();
    expect(screen.getByText('history 1')).toBeInTheDocument();
    expect(screen.getByText('active 0')).toBeInTheDocument();
  });

  it('exposes the error for an unknown isbn', async () => {
    renderWithProviders({ ui: <BookDetailProbe isbn="0000000000000" /> });

    expect(await screen.findByRole('alert')).toHaveTextContent(/libro/i);
  });

  it('exposes a simulated graphql error', async () => {
    server.use(graphqlFailsWith('BookDetail', 'Fallo de detalle'));
    renderWithProviders({ ui: <BookDetailProbe isbn="9788412345674" /> });

    expect(await screen.findByRole('alert')).toHaveTextContent('Fallo de detalle');
  });

  it('stays loading while the operation never responds', async () => {
    server.use(neverResponds('BookDetail'));
    renderWithProviders({ ui: <BookDetailProbe isbn="9788412345674" /> });

    expect(screen.getByRole('status')).toHaveTextContent('loading');
    await waitFor(function stillLoading() {
      expect(screen.getByRole('status')).toHaveTextContent('loading');
    });
  });
});
