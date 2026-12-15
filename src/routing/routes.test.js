import { render } from '@testing-library/react';
import { routes } from './routes';

describe('The Route Table', () => {
  const shellRoute = routes[0];

  it('shows nothing while the router starts', () => {
    const HydrateFallback = shellRoute.HydrateFallback;

    const view = render(<HydrateFallback />);

    expect(view.container).toBeEmptyDOMElement();
  });

  it('keeps the catch-all route as the last child of the shell', () => {
    const { children: shellChildren } = shellRoute;

    expect(shellChildren.at(-1).path).toBe('*');
  });

  it('registers home, books, users and their detail routes', () => {
    const { children: shellChildren } = shellRoute;
    const paths = shellChildren.map(function pathOf(route) {
      return route.path === undefined ? 'index' : route.path;
    });

    expect(paths).toEqual(['index', 'libros', 'libros/:isbn', 'usuarios', 'usuarios/:id', '*']);
  });
});
