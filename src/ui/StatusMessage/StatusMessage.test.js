import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { StatusMessage } from './StatusMessage';

function renderMessage(props) {
  render(
    <MemoryRouter>
      <StatusMessage {...props} />
    </MemoryRouter>
  );
}

describe('The Status Message', () => {
it('announces an error as an alert with its back link', () => {
  renderMessage({ kind: 'error', message: 'Falló la carga.', backTo: '/', backLabel: 'Volver a Inicio' });

  expect(screen.getByRole('alert')).toHaveTextContent('Falló la carga.');
  expect(screen.getByRole('link', { name: 'Volver a Inicio' })).toHaveAttribute('href', '/');
});

it('announces loading as status without a back link', () => {
  renderMessage({ kind: 'loading', message: 'Cargando…', backTo: '/', backLabel: 'Volver a Inicio' });

  expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});

it('announces an empty message as status with its back link', () => {
  renderMessage({ kind: 'empty', message: 'Aún no hay sesiones registradas.', backTo: '/', backLabel: 'Volver a Inicio' });

  expect(screen.getByRole('status')).toHaveTextContent('Aún no hay sesiones registradas.');
  expect(screen.getByRole('link', { name: 'Volver a Inicio' })).toBeInTheDocument();
});
});
