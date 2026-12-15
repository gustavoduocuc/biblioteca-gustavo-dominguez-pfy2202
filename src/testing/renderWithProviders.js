import { ApolloClient, InMemoryCache } from '@apollo/client';
import { HttpLink } from '@apollo/client/link/http';
import { ApolloProvider } from '@apollo/client/react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from '../routing/routes';
import { createAppStore } from '../store/store';

// MSW responde /graphql, así que el cliente es el real.
// La caché es nueva en cada render para que una prueba no vea los datos de otra.
function createTestClient() {
  return new ApolloClient({
    link: new HttpLink({ uri: '/graphql', fetch: (...args) => fetch(...args) }),
    cache: new InMemoryCache(),
  });
}

// Options.basename simula el subpath publicado; options.preloadedState parte con un estado concreto del store.
// El store es real y nuevo en cada render, igual que la caché de Apollo.
export function renderWithProviders(options = {}) {
  const client = createTestClient();
  const store = createAppStore(options.preloadedState);
  const basename = options.basename ?? '';
  const router = createMemoryRouter(routes, {
    basename: basename || '/',
    initialEntries: [`${basename}${options.path ?? '/'}`],
  });
  const content = options.ui ?? <RouterProvider router={router} />;
  const view = render(
    <Provider store={store}>
      <ApolloProvider client={client}>{content}</ApolloProvider>
    </Provider>
  );
  return { ...view, client, router, store };
}
