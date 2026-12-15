import { routes } from './routes';
import { listStaticRoutes } from './listStaticRoutes';

describe('The Static Routes', () => {
  it('lists the sections that are published with their own page', () => {
    expect(listStaticRoutes()).toEqual(['libros', 'usuarios']);
  });

  it('covers the top-level section paths registered in the route table', () => {
    const registered = routes[0].children
      .map((route) => route.path)
      .filter((path) => path && path !== '*' && !path.includes(':'));

    expect(listStaticRoutes()).toEqual(registered);
  });
});
