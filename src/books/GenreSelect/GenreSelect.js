import { selectGenreOptions } from '../../catalog/catalogSlice';
import { genreSelected, selectGenre } from '../../filters/filtersSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { SelectField } from '../../ui/SelectField/SelectField';

export function GenreSelect() {
  const dispatch = useAppDispatch();
  const genre = useAppSelector(selectGenre);
  const options = useAppSelector(selectGenreOptions);
  const fieldOptions = [{ value: '', label: 'Todos los géneros' }].concat(options);

  function handleChange(event) {
    const value = event.target.value;
    dispatch(genreSelected(value === '' ? null : value));
  }

  return (
    <SelectField
      label="Género"
      name="genre"
      value={genre ?? ''}
      options={fieldOptions}
      onChange={handleChange}
    />
  );
}
