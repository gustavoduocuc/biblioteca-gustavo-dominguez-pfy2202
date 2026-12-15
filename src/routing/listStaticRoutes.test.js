import { routes } from './routes';
import { listStaticRoutes } from './listStaticRoutes';

describe('The Static Routes', () => {
  it('lists the sections that are published with their own page', () => {
    expect(listStaticRoutes()).toEqual(['libros', 'usuarios']);
  });

  it('matches the sections registered in the route table', () => {
    const registered = routes[0].children.map((route) => route.path).filter((path) => path && path !== '*');

    expect(listStaticRoutes()).toEqual(registered);
  });
});
