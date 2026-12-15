import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { books } from '../../data/books';
import { renderWithProviders } from '../../testing/renderWithProviders';

describe('The Books Catalog Interactions', () => {
  it('reloads the list when the genre changes', async () => {
    renderWithProviders({ path: '/libros?genero=ciencia' });
    expect(await screen.findByText(/Mostrando 3 de 3/)).toBeInTheDocument();

    const select = screen.getByLabelText('Género');
    await waitFor(function optionsReady() {
      expect(within(select).getByRole('option', { name: 'Historia' })).toBeInTheDocument();
    });
    await userEvent.selectOptions(select, 'historia');

    await waitFor(function assertHistory() {
      expect(screen.getByText(/Mostrando 2 de 2/)).toBeInTheDocument();
    });
  });

  it('caps the list at ten books for fiction', async () => {
    const fictionTotal = books.filter(function isFiction(book) {
      return book.genre === 'ficcion';
    }).length;
    renderWithProviders({ path: '/libros?genero=ficcion' });

    expect(await screen.findByText(`Mostrando 10 de ${fictionTotal}`)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(10);
  });

  it('opens the book detail from a card', async () => {
    renderWithProviders({ path: '/libros?genero=ciencia' });

    await userEvent.click(await screen.findByRole('link', { name: /Átomos en movimiento/i }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Átomos en movimiento' })).toBeInTheDocument();
  });

  it('opens a user detail from a borrower link', async () => {
    renderWithProviders({ path: '/libros?genero=ficcion' });

    const borrower = await screen.findByRole('link', { name: 'Camila Rojas' });
    expect(borrower).toHaveAttribute('href', '/usuarios/u1');
    await userEvent.click(borrower);

    expect(await screen.findByRole('heading', { level: 1, name: 'Camila Rojas' })).toBeInTheDocument();
  });

  it('keeps borrower links outside book links on the list', async () => {
    renderWithProviders({ path: '/libros?genero=ficcion' });

    const bookLink = await screen.findByRole('link', { name: /Tierra de nadie/i });
    expect(within(bookLink).queryByRole('link', { name: 'Camila Rojas' })).toBeNull();
    expect(screen.getByRole('link', { name: 'Camila Rojas' })).toHaveAttribute('href', '/usuarios/u1');
  });
});
