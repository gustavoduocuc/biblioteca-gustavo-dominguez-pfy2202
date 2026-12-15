import { searchChanged, selectSearch } from '../../filters/filtersSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fieldClass, labelClass } from '../../ui/fieldClass';

export function UserSearchField() {
  const dispatch = useAppDispatch();
  const search = useAppSelector(selectSearch);

  function handleChange(event) {
    dispatch(searchChanged(event.target.value));
  }

  return (
    <label className={labelClass}>
      Buscar por nombre
      <input
        className={fieldClass}
        type="search"
        name="user-search"
        value={search}
        onChange={handleChange}
        autoComplete="off"
      />
    </label>
  );
}
