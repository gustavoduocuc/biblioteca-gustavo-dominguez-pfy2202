import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { screen } from '@testing-library/react';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderWithProviders } from './renderWithProviders';

const getSessions = gql`
  query GetSessions {
    sessions {
      id
    }
  }
`;

function SessionCount() {
  const result = useQuery(getSessions);
  return <p>{result.loading ? 'loading' : `${result.data.sessions.length} sesiones`}</p>;
}

function answerSessions(count) {
  const sessions = Array.from({ length: count }, (_, index) => ({ __typename: 'Session', id: `s-${index}` }));
  server.use(graphql.query('GetSessions', () => HttpResponse.json({ data: { sessions } })));
}

describe('The renderWithProviders helper', () => {
  it('opens the app at the given path', async () => {
    renderWithProviders({ path: '/no-existe' });

    expect(await screen.findByRole('heading', { level: 1, name: 'Página no encontrada' })).toBeInTheDocument();
  });

  it('opens the home page when no path is given', async () => {
    renderWithProviders();

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Lecturas para Todos' })
    ).toBeInTheDocument();
  });

  it('renders a single component with a real graphql client', async () => {
    answerSessions(3);

    renderWithProviders({ ui: <SessionCount /> });

    expect(await screen.findByText('3 sesiones')).toBeInTheDocument();
  });

  it('starts every render with an empty cache', async () => {
    answerSessions(3);
    const { client: firstClient, unmount } = renderWithProviders({ ui: <SessionCount /> });
    await screen.findByText('3 sesiones');
    unmount();

    const { client: secondClient } = renderWithProviders({ ui: <SessionCount /> });

    expect(screen.getByText('loading')).toBeInTheDocument();
    expect(secondClient.cache.extract()).not.toEqual(firstClient.cache.extract());
    expect(await screen.findByText('3 sesiones')).toBeInTheDocument();
  });

  it('keeps the app under a base path when one is given', async () => {
    renderWithProviders({ path: '/', basename: '/biblioteca' });

    expect(await screen.findByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/biblioteca');
  });
});
