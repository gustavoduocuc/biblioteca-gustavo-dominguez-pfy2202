import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../testing/renderWithProviders';
import { useAppDispatch, useAppSelector } from './hooks';

function StoreProbe() {
  const dispatch = useAppDispatch();
  const sliceCount = useAppSelector((state) => Object.keys(state).length);

  return (
    <button type="button" onClick={() => dispatch({ type: 'probe/clicked' })}>
      {sliceCount} slices
    </button>
  );
}

describe('The Store Hooks', () => {
  it('reads the state of the store of the app', () => {
    renderWithProviders({ ui: <StoreProbe /> });

    expect(screen.getByRole('button', { name: '3 slices' })).toBeInTheDocument();
  });

  it('dispatches actions to the store of the app', () => {
    const { store } = renderWithProviders({ ui: <StoreProbe /> });
    const dispatched = jest.fn();
    store.subscribe(dispatched);

    userEvent.click(screen.getByRole('button', { name: '3 slices' }));


    expect(dispatched).toHaveBeenCalledTimes(1);
  });
});
