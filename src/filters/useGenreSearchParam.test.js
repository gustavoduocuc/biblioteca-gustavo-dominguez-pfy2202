import { ApolloClient, InMemoryCache } from '@apollo/client';
import { HttpLink } from '@apollo/client/link/http';
import { ApolloProvider } from '@apollo/client/react';
import { act, render, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { fetchGenres } from '../catalog/catalogSlice';
import { createAppStore } from '../store/store';
import { genreSelected } from './filtersSlice';
import { useGenreSearchParam } from './useGenreSearchParam';

function GenreProbe() {
  useGenreSearchParam();
  return <p>probe</p>;
}

function renderProbe(path) {
  const store = createAppStore();
  const client = new ApolloClient({
    link: new HttpLink({ uri: '/graphql', fetch: (...args) => fetch(...args) }),
    cache: new InMemoryCache(),
  });
  const router = createMemoryRouter(
    [
      { path: '/', element: <p>home</p> },
      { path: '/libros', element: <GenreProbe /> },
    ],
    { initialEntries: [path] }
  );
  render(
    <Provider store={store}>
      <ApolloProvider client={client}>
        <RouterProvider router={router} />
      </ApolloProvider>
    </Provider>
  );
  return { store, router };
}

describe('useGenreSearchParam', () => {
  it('hydrates the selected genre from the URL', async () => {
    const view = renderProbe('/libros?genero=ciencia');
    await act(() => view.store.dispatch(fetchGenres()));

    await waitFor(function assertGenre() {
      expect(view.store.getState().filters.genre).toBe('ciencia');
    });
  });

  it('ignores an unknown genre in the URL once genres are loaded', async () => {
    const view = renderProbe('/libros?genero=no-existe');
    await act(() => view.store.dispatch(fetchGenres()));

    await waitFor(function assertIgnored() {
      expect(view.store.getState().filters.genre).toBeNull();
    });
  });

  it('writes the selected genre to the URL', async () => {
    const view = renderProbe('/libros');
    await act(() => view.store.dispatch(fetchGenres()));
    act(() => {
      view.store.dispatch(genreSelected('poesia'));
    });

    await waitFor(function assertUrl() {
      expect(view.router.state.location.search).toContain('genero=poesia');
    });
  });

  it('keeps the genre in the store after navigating away and back', async () => {
    const view = renderProbe('/libros');
    await act(() => view.store.dispatch(fetchGenres()));
    act(() => {
      view.store.dispatch(genreSelected('historia'));
    });

    await act(() => view.router.navigate('/'));
    await act(() => view.router.navigate('/libros'));

    expect(view.store.getState().filters.genre).toBe('historia');
  });
});
