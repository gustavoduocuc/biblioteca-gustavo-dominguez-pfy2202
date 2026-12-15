import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { screen } from '@testing-library/react';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderWithProviders } from '../testing/renderWithProviders';

const getGreeting = gql`
  query GetGreeting {
    greeting
  }
`;

function Greeting() {
  const result = useQuery(getGreeting);
  return <p>{result.loading ? 'loading' : result.data.greeting}</p>;
}

describe('The Apollo Query', () => {
it('shows the query data from the real client', async () => {
  server.use(graphql.query('GetGreeting', () => HttpResponse.json({ data: { greeting: 'hola' } })));

  renderWithProviders({ ui: <Greeting /> });

  expect(screen.getByText('loading')).toBeInTheDocument();
  expect(await screen.findByText('hola')).toBeInTheDocument();
});
});
