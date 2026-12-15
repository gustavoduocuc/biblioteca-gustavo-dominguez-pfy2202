import { screen } from '@testing-library/react';
import { renderWithProviders } from '../testing/renderWithProviders';
import { getRouterBasename } from './routerBasename';

const publishedBase = '/biblioteca-gustavo-dominguez-pfy2202';

describe('The Router Basename', () => {
  it('keeps the app at the root when the public url is empty', () => {
    const emptyBasename = getRouterBasename('');
    const missingBasename = getRouterBasename(undefined);

    expect(emptyBasename).toBe('/');
    expect(missingBasename).toBe('/');
  });

  it('uses the public url as the base without a trailing slash', () => {
    const basename = getRouterBasename(publishedBase);
    const withTrailingSlash = getRouterBasename(`${publishedBase}/`);

    expect(basename).toBe(publishedBase);
    expect(withTrailingSlash).toBe(publishedBase);
  });

  function renderPublished(path) {
    renderWithProviders({ path, basename: publishedBase });
  }

  it('opens home at the root address under the base', async () => {
    renderPublished('/');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Lecturas para Todos' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page');
  });

  it('shows the app notice for an unknown address under the base', async () => {
    renderPublished('/no-existe');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Página no encontrada' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver a Inicio' })).toHaveAttribute(
      'href',
      publishedBase
    );
  });
});
