import { screen, within } from '@testing-library/react';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The Home Page', () => {
  it('welcomes people to Lecturas para Todos', async () => {
    renderWithProviders({ path: '/' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Lecturas para Todos' })).toBeInTheDocument();
  });

  it('explains what the library lets them consult', async () => {
    renderWithProviders({ path: '/' });

    expect(await screen.findByText(/libros que cada persona tiene prestados/i)).toBeInTheDocument();
    expect(screen.getByText(/explora el catálogo por género/i)).toBeInTheDocument();
  });

  it('links to Libros and Usuarios', async () => {
    renderWithProviders({ path: '/' });

    const sections = await screen.findByRole('list', { name: 'Secciones' });

    expect(within(sections).getByRole('link', { name: /^Libros/ })).toHaveAttribute('href', '/libros');
    expect(within(sections).getByRole('link', { name: /^Usuarios/ })).toHaveAttribute('href', '/usuarios');

  });
});
