import { createBrowserRouter } from 'react-router';
import { BookDetailPage } from '../books/BookDetailPage/BookDetailPage';
import { BooksPage } from '../books/BooksPage/BooksPage';
import { HomePage } from '../home/HomePage/HomePage';
import { AppShell } from '../shell/AppShell/AppShell';
import { UserDetailPage } from '../users/UserDetailPage/UserDetailPage';
import { UsersPage } from '../users/UsersPage/UsersPage';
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
      { path: 'libros', Component: BooksPage },
      { path: 'libros/:isbn', Component: BookDetailPage },
      { path: 'usuarios', Component: UsersPage },
      { path: 'usuarios/:id', Component: UserDetailPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
];

export const appRouter = createBrowserRouter(routes, {
  basename: getRouterBasename(process.env.PUBLIC_URL),
});
