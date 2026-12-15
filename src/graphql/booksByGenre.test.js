import { screen, waitFor } from '@testing-library/react';
import { graphqlFailsWith, graphqlRespondsEmptyBooks, neverResponds } from '../mocks/scenarios';
import { server } from '../mocks/server';
import { renderWithProviders } from '../testing/renderWithProviders';
import { useBooksByGenre } from './booksByGenre';

function BooksByGenreProbe(props) {
  const remote = useBooksByGenre(props.genre);

  if (remote.isLoading) {
    return <p role="status">loading</p>;
  }
  if (remote.errorMessage) {
    return (
      <div>
        <p role="alert">{remote.errorMessage}</p>
        <button type="button" onClick={() => remote.refetch()}>
          Reintentar
        </button>
      </div>
    );
  }
  if (remote.books.length === 0) {
    return <p>empty {remote.total}</p>;
  }
  return (
    <p>
      data {remote.books.length} of {remote.total}
    </p>
  );
}

describe('useBooksByGenre', () => {
  it('loads books for a genre', async () => {
    renderWithProviders({ ui: <BooksByGenreProbe genre="ciencia" /> });

    expect(screen.getByRole('status')).toHaveTextContent('loading');
    expect(await screen.findByText(/data 3 of 3/)).toBeInTheDocument();
  });

  it('shows an empty list', async () => {
    server.use(graphqlRespondsEmptyBooks());
    renderWithProviders({ ui: <BooksByGenreProbe genre="ensayo" /> });

    expect(await screen.findByText('empty 0')).toBeInTheDocument();
  });

  it('exposes the graphql error', async () => {
    server.use(graphqlFailsWith('BooksByGenre', 'Fallo de catálogo'));
    renderWithProviders({ ui: <BooksByGenreProbe genre="ciencia" /> });

    expect(await screen.findByRole('alert')).toHaveTextContent('Fallo de catálogo');
  });

  it('stays loading while the operation never responds', async () => {
    server.use(neverResponds('BooksByGenre'));
    renderWithProviders({ ui: <BooksByGenreProbe genre="ciencia" /> });

    expect(screen.getByRole('status')).toHaveTextContent('loading');
    await waitFor(function stillLoading() {
      expect(screen.getByRole('status')).toHaveTextContent('loading');
    });
  });
});
