import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fetchGenres } from '../../catalog/catalogSlice';
import { renderWithProviders } from '../../testing/renderWithProviders';
import { GenreSelect } from './GenreSelect';

describe('The Genre Select', () => {
  it('lists the genres and updates the filter', async () => {
    const { store } = renderWithProviders({ ui: <GenreSelect /> });
    await act(() => store.dispatch(fetchGenres()));

    const select = await screen.findByLabelText('Género');
    expect(select).toBeInTheDocument();

    await waitFor(function assertOptions() {
      expect(within(select).getAllByRole('option')).toHaveLength(8);
    });

    await userEvent.selectOptions(select, 'ficcion');
    expect(store.getState().filters.genre).toBe('ficcion');

    await userEvent.selectOptions(select, '');
    expect(store.getState().filters.genre).toBeNull();
  });
});
