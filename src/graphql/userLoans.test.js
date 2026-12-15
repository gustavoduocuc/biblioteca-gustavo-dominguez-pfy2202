import { screen, waitFor } from '@testing-library/react';
import { graphqlFailsWith, graphqlRespondsEmptyUserLoans, neverResponds } from '../mocks/scenarios';
import { server } from '../mocks/server';
import { renderWithProviders } from '../testing/renderWithProviders';
import { useUserLoans } from './userLoans';

function UserLoansProbe(props) {
  const remote = useUserLoans(props.id);

  if (remote.isLoading) {
    return <p role="status">loading</p>;
  }
  if (remote.errorMessage) {
    return <p role="alert">{remote.errorMessage}</p>;
  }
  if (!remote.user) {
    return <p>missing</p>;
  }
  return (
    <div>
      <p>{remote.user.name}</p>
      <p>loans {remote.user.loans.length}</p>
    </div>
  );
}

describe('useUserLoans', () => {
  it('loads a user with loans', async () => {
    renderWithProviders({ ui: <UserLoansProbe id="u1" /> });

    expect(screen.getByRole('status')).toHaveTextContent('loading');
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText(/loans [1-9]/)).toBeInTheDocument();
  });

  it('loads a user with an empty loans list', async () => {
    server.use(graphqlRespondsEmptyUserLoans('UserLoans', { id: 'u1', name: 'Camila Rojas' }));
    renderWithProviders({ ui: <UserLoansProbe id="u1" /> });

    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('loans 0')).toBeInTheDocument();
  });

  it('exposes the error for an unknown id', async () => {
    renderWithProviders({ ui: <UserLoansProbe id="u-missing" /> });

    expect(await screen.findByRole('alert')).toHaveTextContent(/persona|usuario/i);
  });

  it('exposes a simulated graphql error', async () => {
    server.use(graphqlFailsWith('UserLoans', 'Fallo de préstamos'));
    renderWithProviders({ ui: <UserLoansProbe id="u1" /> });

    expect(await screen.findByRole('alert')).toHaveTextContent('Fallo de préstamos');
  });

  it('stays loading while the operation never responds', async () => {
    server.use(neverResponds('UserLoans'));
    renderWithProviders({ ui: <UserLoansProbe id="u1" /> });

    expect(screen.getByRole('status')).toHaveTextContent('loading');
    await waitFor(function stillLoading() {
      expect(screen.getByRole('status')).toHaveTextContent('loading');
    });
  });
});
