import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SelectField } from './SelectField';

const options = ['Todos', 'Novela', 'Poesía'];

function renderField(props = {}) {
  return render(<SelectField label="Género" name="genre" options={options} value="Todos" onChange={() => {}} {...props} />);
}

describe('The Select Field', () => {
  it('lists every option under its label', () => {
    renderField();

    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual(options);
    expect(screen.getByLabelText('Género')).toHaveValue('Todos');
  });

  it('reports the option the person chooses', () => {
    const onChange = jest.fn();
    renderField({ onChange });

    userEvent.selectOptions(screen.getByLabelText('Género'), 'Novela');

    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('explains an error and links it to the field', () => {
    renderField({ error: 'Elige un tipo' });

    const field = screen.getByLabelText('Género');

    expect(field).toBeInvalid();
    expect(field).toHaveAccessibleDescription('Elige un tipo');
  });

  it('does not show an error by default', () => {
    renderField();

    expect(screen.getByLabelText('Género')).toBeValid();
    expect(screen.queryByText('Elige un tipo')).not.toBeInTheDocument();
  });
});
