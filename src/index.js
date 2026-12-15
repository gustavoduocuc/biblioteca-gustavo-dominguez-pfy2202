import React from 'react';
import { ApolloProvider } from '@apollo/client/react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router';
import './index.css';
import { createApolloClient } from './graphql/client';
import reportWebVitals from './reportWebVitals';
import { ensureBasenameTrailingSlash } from './routing/ensureBasenameTrailingSlash';
import { appRouter } from './routing/routes';
import { createAppStore } from './store/store';

const basenameRedirect = ensureBasenameTrailingSlash(
  process.env.PUBLIC_URL,
  window.location.pathname,
  window.location.search,
  window.location.hash
);

// El mock se activa por defecto (también en producción); REACT_APP_USE_MOCKS=false lo desactiva.
async function enableMocking() {
  if (process.env.REACT_APP_USE_MOCKS === 'false') {
    return;
  }
  try {
    const { worker } = await import('./mocks/browser');
    await worker.start({
      serviceWorker: {
        url: `${process.env.PUBLIC_URL}/mockServiceWorker.js`,
        options: { scope: `${process.env.PUBLIC_URL}/` },
      },
      onUnhandledRequest: 'bypass',
    });
  } catch (error) {
    console.error('No se pudo iniciar la API mock', error);
  }
}

// El cliente Apollo y su ApolloProvider se crean aquí, después de enableMocking():
// ninguna consulta debe salir antes de que el worker de MSW esté activo.
function renderApp() {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  const client = createApolloClient();
  const store = createAppStore();
  root.render(
    <React.StrictMode>
      <Provider store={store}>
        <ApolloProvider client={client}>
          <RouterProvider router={appRouter} />
        </ApolloProvider>
      </Provider>
    </React.StrictMode>
  );
}

if (basenameRedirect) {
  window.location.replace(basenameRedirect);
} else {
  enableMocking().then(renderApp);
  reportWebVitals();
}
