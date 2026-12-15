import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { neverResponds } from '../mocks/scenarios';
import { ApiError } from './ApiError';
import { getJson } from './httpClient';

const resourcePath = '/api/resources';

function respondWith(status, body) {
  server.use(http.get(resourcePath, () => HttpResponse.json(body, { status })));
}

describe('The HTTP Client', () => {
  it('shows the body of a successful response', async () => {
    respondWith(200, [{ id: 1 }]);

    const body = await getJson(resourcePath);

    expect(body).toEqual([{ id: 1 }]);
  });

  it('cancels the request when the caller aborts', async () => {
    server.use(neverResponds(resourcePath));
    const controller = new AbortController();

    const pending = getJson(resourcePath, { signal: controller.signal });
    controller.abort();

    await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('reports a failed response with its status and message', async () => {
    respondWith(404, { message: 'El recurso no existe.' });

    const pending = getJson(resourcePath);

    await expect(pending).rejects.toMatchObject({
      name: 'ApiError',
      status: 404,
      message: 'El recurso no existe.',
    });
  });

  it('shows a fallback message when a failed response has no JSON body', async () => {
    server.use(http.get(resourcePath, () => HttpResponse.text('no es json', { status: 500 })));

    const failure = await getJson(resourcePath).catch((error) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure.status).toBe(500);
    expect(failure.message).toMatch(/servidor/i);
  });

  it('reports an error when a successful response is not JSON', async () => {
    server.use(http.get(resourcePath, () => HttpResponse.text('no es json')));

    const pending = getJson(resourcePath);

    await expect(pending).rejects.toBeInstanceOf(ApiError);
  });

  it('reports a connection problem without a status when the network fails', async () => {
    server.use(http.get(resourcePath, () => HttpResponse.error()));

    const failure = await getJson(resourcePath).catch((error) => error);

    expect(failure).toBeInstanceOf(ApiError);
    expect(failure.status).toBeUndefined();
    expect(failure.message).toMatch(/conexión|red/i);
  });

  it('keeps an abort as an abort when the caller cancels', async () => {
    server.use(neverResponds(resourcePath));
    const controller = new AbortController();

    const pending = getJson(resourcePath, { signal: controller.signal });
    controller.abort();

    await expect(pending).rejects.toBe(controller.signal.reason);
  });

  it('shows a fallback message when a failed response has no message', async () => {
    respondWith(500, { detail: 'sin mensaje' });

    const failure = await getJson(resourcePath).catch((error) => error);

    expect(failure.status).toBe(500);
    expect(failure.message).toMatch(/servidor/i);
  });
});
