import { screen, within } from '@testing-library/react';
import { renderWithProviders } from '../testing/renderWithProviders';

async function readMenu() {
  return screen.findByRole('navigation', { name: 'Secciones' });
}

function markedLinks(menu) {
  return within(menu)
    .getAllByRole('link')
    .filter((link) => link.getAttribute('aria-current') === 'page');
}

describe('The Section Menu', () => {
  it('offers Inicio, Libros and Usuarios', async () => {
    renderWithProviders({ path: '/' });

    const menu = await readMenu();
    const links = within(menu).getAllByRole('link');

    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/', '/libros', '/usuarios']);
    expect(links[0]).toHaveTextContent('Inicio');
  });

  it('keeps Libros and Usuarios as active sections', async () => {
    renderWithProviders({ path: '/' });

    const menu = await readMenu();

    expect(within(menu).getByRole('link', { name: 'Libros' })).toBeInTheDocument();
    expect(within(menu).getByRole('link', { name: 'Usuarios' })).toBeInTheDocument();
    expect(within(menu).queryByText(/próximamente/i)).not.toBeInTheDocument();
  });

  it('marks Inicio on the home page', async () => {
    renderWithProviders({ path: '/' });

    const marked = markedLinks(await readMenu());

    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent('Inicio');
  });

  it('marks Libros on its page', async () => {
    renderWithProviders({ path: '/libros' });

    const marked = markedLinks(await readMenu());

    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent('Libros');
  });

  it('marks Libros on a book detail', async () => {
    renderWithProviders({ path: '/libros/9788412345674' });

    const marked = markedLinks(await readMenu());

    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent('Libros');
  });

  it('marks Usuarios on its page', async () => {
    renderWithProviders({ path: '/usuarios' });

    const marked = markedLinks(await readMenu());

    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent('Usuarios');
  });

  it('marks Usuarios on a user file', async () => {
    renderWithProviders({ path: '/usuarios/u1' });

    const marked = markedLinks(await readMenu());

    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent('Usuarios');
  });

  it('marks no section on an unknown address', async () => {
    renderWithProviders({ path: '/no-existe' });

    const marked = markedLinks(await readMenu());

    expect(marked).toHaveLength(0);
  });

  it('shows the not found notice inside the shell', async () => {
    renderWithProviders({ path: '/no-existe' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Página no encontrada' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver a Inicio' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Lecturas para Todos' })).toHaveAttribute('href', '/');
  });

  it('shows the brand logo in the header', async () => {
    renderWithProviders({ path: '/' });

    expect(await screen.findByRole('img', { name: 'Lecturas para Todos' })).toBeInTheDocument();
  });
});
