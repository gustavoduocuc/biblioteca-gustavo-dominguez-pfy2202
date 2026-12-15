import { createBrowserRouter } from 'react-router';
import { ComingSoonPage } from '../comingSoon/ComingSoonPage/ComingSoonPage';
import { HomePage } from '../home/HomePage/HomePage';
import { AppShell } from '../shell/AppShell/AppShell';
import { NotFoundPage } from './NotFoundPage/NotFoundPage';
import { getRouterBasename } from './routerBasename';

function ShellHydrateFallback() {
  return null;
}

export const routes = [
  {
    path: '/',
    Component: AppShell,
    HydrateFallback: ShellHydrateFallback,
    children: [
      { index: true, Component: HomePage },
      { path: 'libros', element: <ComingSoonPage title="Libros" /> },
      { path: 'usuarios', element: <ComingSoonPage title="Usuarios" /> },
      { path: '*', Component: NotFoundPage },
    ],
  },
];

export const appRouter = createBrowserRouter(routes, {
  basename: getRouterBasename(process.env.PUBLIC_URL),
});
