import { http, HttpResponse } from 'msw';
import { handlers } from './handlers';
import { restFailsWith } from './scenarios';
import { server } from './server';

const resourcePath = '/api/resources';

describe('The Mock Server', () => {
  it('uses every handler the browser worker uses', () => {
    expect(server.listHandlers()).toHaveLength(handlers.length);
  });

  it('rejects requests that have no handler', async () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

    await expect(fetch('/api/unknown-route')).rejects.toThrow();

    consoleError.mockRestore();
  });

  it('uses a one-off scenario only inside the test that asks for it', async () => {
    server.use(restFailsWith(resourcePath, 500));

    const response = await fetch(resourcePath);

    expect(response.status).toBe(500);
  });

  it('forgets the one-off scenario in the next test', async () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

    await expect(fetch(resourcePath)).rejects.toThrow();

    consoleError.mockRestore();
  });

  it('answers with a handler added inside the test', async () => {
    server.use(http.get(resourcePath, () => HttpResponse.json({ ok: true })));

    const response = await fetch(resourcePath);

    expect(await response.json()).toEqual({ ok: true });
  });
});
