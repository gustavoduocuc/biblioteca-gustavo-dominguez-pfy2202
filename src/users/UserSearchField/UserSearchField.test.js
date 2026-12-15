import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { selectSearch } from '../../filters/filtersSlice';
import { renderWithProviders } from '../../testing/renderWithProviders';
import { UserSearchField } from './UserSearchField';

describe('The User Search Field', () => {
  it('has an accessible label and dispatches search changes', async () => {
    const view = renderWithProviders({ ui: <UserSearchField /> });

    const input = screen.getByLabelText('Buscar por nombre');
    expect(input).toHaveValue('');

    await userEvent.type(input, 'Cami');

    expect(selectSearch(view.store.getState())).toBe('Cami');
    expect(input).toHaveValue('Cami');
  });

  it('reflects the shared search state', () => {
    renderWithProviders({
      ui: <UserSearchField />,
      preloadedState: {
        filters: { genre: null, search: 'Ignacio' },
      },
    });

    expect(screen.getByLabelText('Buscar por nombre')).toHaveValue('Ignacio');
  });
});
