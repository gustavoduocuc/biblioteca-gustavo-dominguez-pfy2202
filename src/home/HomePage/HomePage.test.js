import { screen } from '@testing-library/react';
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

  it('describes the sections that are coming soon', async () => {
    renderWithProviders({ path: '/' });

    const sections = await screen.findByRole('list', { name: 'Secciones próximas' });

    expect(sections).toHaveTextContent('Libros');
    expect(sections).toHaveTextContent('Usuarios');
  });
});
