import { graphql, http, HttpResponse } from 'msw';
import {
  graphqlFailsWith,
  graphqlRespondsEmptyBooks,
  graphqlRespondsEmptyUserLoans,
  neverResponds,
  respondsSlowly,
  restFailsWith,
  restRespondsEmpty,
  restRespondsEmptyBooks,
} from './scenarios';
import { server } from './server';

const resourcePath = '/api/resources';
const genresPath = '/api/genres';
const booksPath = '/api/books';
const usersPath = '/api/users';

function queryGraphql(operationName) {
  return fetch('/graphql', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ query: `query ${operationName} { items { id } }` }),
  }).then((response) => response.json());
}

function answerByDefault() {
  server.use(
    http.get(resourcePath, () => HttpResponse.json([{ id: 1 }])),
    graphql.query('GetItems', () => HttpResponse.json({ data: { items: [{ id: 1 }] } }))
  );
}

describe('The REST Scenarios', () => {
  it('fails a route with the given status and a default message', async () => {
    server.use(restFailsWith(resourcePath, 503));

    const response = await fetch(resourcePath);

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ message: 'Error simulado del servidor.' });
  });

  it('fails a route with the given message', async () => {
    server.use(restFailsWith(resourcePath, 404, 'El recurso no existe.'));

    const response = await fetch(resourcePath);

    expect(await response.json()).toEqual({ message: 'El recurso no existe.' });
  });

  it('answers a route with an empty list', async () => {
    server.use(restRespondsEmpty(resourcePath));

    const response = await fetch(resourcePath);

    expect(await response.json()).toEqual([]);
  });

  it('fails the library endpoints with an error scenario', async () => {
    server.use(
      restFailsWith(genresPath, 500),
      restFailsWith(booksPath, 500),
      restFailsWith(usersPath, 500)
    );

    expect((await fetch(genresPath)).status).toBe(500);
    expect((await fetch(booksPath)).status).toBe(500);
    expect((await fetch(usersPath)).status).toBe(500);
  });

  it('answers the library endpoints with empty scenarios', async () => {
    server.use(
      restRespondsEmpty(genresPath),
      restRespondsEmptyBooks(booksPath),
      restRespondsEmpty(usersPath)
    );

    expect(await (await fetch(genresPath)).json()).toEqual([]);
    expect(await (await fetch(booksPath)).json()).toEqual({ genre: null, total: 0, books: [] });
    expect(await (await fetch(usersPath)).json()).toEqual([]);
  });
});


describe('The GraphQL Scenarios', () => {
  it('answers an operation with the given graphql error', async () => {
    server.use(graphqlFailsWith('GetItems', 'Fallo de prueba'));

    const body = await queryGraphql('GetItems');

    expect(body.errors).toEqual([{ message: 'Fallo de prueba' }]);
  });

  it('fails catalog operations with an error scenario', async () => {
    server.use(
      graphqlFailsWith('BooksByGenre', 'Fallo de catálogo'),
      graphqlFailsWith('BookDetail', 'Fallo de detalle')
    );

    const booksBody = await queryGraphql('BooksByGenre');
    const detailBody = await queryGraphql('BookDetail');

    expect(booksBody.errors).toEqual([{ message: 'Fallo de catálogo' }]);
    expect(detailBody.errors).toEqual([{ message: 'Fallo de detalle' }]);
  });

  it('fails UserLoans with an error scenario', async () => {
    server.use(graphqlFailsWith('UserLoans', 'Fallo de préstamos'));

    const body = await queryGraphql('UserLoans');

    expect(body.errors).toEqual([{ message: 'Fallo de préstamos' }]);
  });

  it('answers BooksByGenre with an empty books scenario', async () => {
    server.use(graphqlRespondsEmptyBooks());

    const body = await queryGraphql('BooksByGenre');

    expect(body.data.booksByGenre).toEqual({ genre: null, total: 0, books: [] });
  });

  it('answers UserLoans with an empty loans scenario', async () => {
    server.use(graphqlRespondsEmptyUserLoans());

    const body = await queryGraphql('UserLoans');

    expect(body.data.user).toEqual({
      id: 'u-empty',
      name: 'Sin préstamos',
      loans: [],
    });
  });
});

describe('The Pending Scenarios', () => {
  it('keeps a REST request pending until it is cancelled', async () => {
    server.use(neverResponds(resourcePath));
    const controller = new AbortController();

    const pending = fetch(resourcePath, { signal: controller.signal });
    controller.abort();

    await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('keeps a graphql operation pending until it is cancelled', async () => {
    server.use(neverResponds('GetItems'));
    const controller = new AbortController();

    const pending = fetch('/graphql', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ query: 'query GetItems { items { id } }' }),
      signal: controller.signal,
    });
    controller.abort();

    await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
  });
});

describe('The Slow Scenarios', () => {
  it('answers with the default data after the waiting time', async () => {
    answerByDefault();
    server.use(respondsSlowly(resourcePath, 20));
    const startedAt = Date.now();

    const response = await fetch(resourcePath);

    expect(await response.json()).toEqual([{ id: 1 }]);
    expect(Date.now() - startedAt).toBeGreaterThanOrEqual(15);
  });

  it('delays a graphql operation and keeps the default answer', async () => {
    answerByDefault();
    server.use(respondsSlowly('GetItems', 20));

    const body = await queryGraphql('GetItems');

    expect(body.data.items).toEqual([{ id: 1 }]);
  });
});
