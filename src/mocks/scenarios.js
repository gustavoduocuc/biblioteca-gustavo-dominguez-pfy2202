import { delay, graphql, http, HttpResponse } from 'msw';

// Fábricas de handlers para escenarios puntuales: se usan con server.use(...) en cada prueba.
// pathOrOperation: una ruta REST ("/api/...") o una operación GraphQL ("GetBooks").

function handlerFor(pathOrOperation, resolver) {
  if (pathOrOperation.startsWith('/')) {
    return http.get(pathOrOperation, resolver);
  }
  return graphql.query(pathOrOperation, resolver);
}

export function restFailsWith(path, status, message = 'Error simulado del servidor.') {
  return http.get(path, () => HttpResponse.json({ message }, { status }));
}

export function restRespondsEmpty(path) {
  return http.get(path, () => HttpResponse.json([]));
}

export function restRespondsEmptyBooks(path = '/api/books') {
  return http.get(path, () => HttpResponse.json({ genre: null, total: 0, books: [] }));
}

export function graphqlFailsWith(operation, message) {
  return graphql.query(operation, () => HttpResponse.json({ errors: [{ message }] }));
}

export function graphqlRespondsEmptyBooks(operation = 'BooksByGenre') {
  return graphql.query(operation, () =>
    HttpResponse.json({
      data: {
        booksByGenre: { genre: null, total: 0, books: [] },
      },
    })
  );
}

export function graphqlRespondsEmptyUserLoans(operation = 'UserLoans', user = { id: 'u-empty', name: 'Sin préstamos' }) {
  return graphql.query(operation, () =>
    HttpResponse.json({
      data: {
        user: {
          id: user.id,
          name: user.name,
          loans: [],
        },
      },
    })
  );
}

// Nunca responde: sirve para ver el estado de carga o la cancelación.
export function neverResponds(pathOrOperation) {
  return handlerFor(pathOrOperation, () => delay('infinite'));
}

// Espera y luego deja que responda el handler por defecto (carga primero, datos después).
export function respondsSlowly(pathOrOperation, milliseconds) {
  return handlerFor(pathOrOperation, async () => {
    await delay(milliseconds);
  });
}
