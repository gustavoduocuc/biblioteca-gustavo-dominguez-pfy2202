import { useEffect } from 'react';
import { Link } from 'react-router';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { Card } from '../../ui/Card/Card';
import { focusRingClass } from '../../ui/focusRing';
import { UserIcon } from '../../ui/icons';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { UserSearchField } from '../UserSearchField/UserSearchField';
import { fetchUsers, selectUsersFiltered, selectUsersState } from '../usersSlice';

const linkClass = `flex min-h-11 items-center justify-between gap-3 p-4 ${focusRingClass}`;

export function UsersPage() {
  const dispatch = useAppDispatch();
  const usersState = useAppSelector(selectUsersState);
  const users = useAppSelector(selectUsersFiltered);

  useEffect(
    function loadUsers() {
      const promise = dispatch(fetchUsers());
      return function cancel() {
        promise.abort();
      };
    },
    [dispatch]
  );

  function handleRetry() {
    dispatch(fetchUsers());
  }

  return (
    <section className="flex flex-col gap-section">
      <div className="flex max-w-reading flex-col gap-3">
        <PageTitle>Usuarios</PageTitle>
        <p className="text-base text-muted">Personas socias y cuántos préstamos activos tienen.</p>
        <UserSearchField />
      </div>
      {usersState.status === 'loading' || usersState.status === 'idle' ? (
        <StatusMessage kind="loading" message="Cargando usuarios…" />
      ) : null}
      {usersState.status === 'failed' ? (
        <div className="flex flex-col gap-3">
          <StatusMessage kind="error" message={usersState.error} />
          <button
            type="button"
            className="inline-flex min-h-11 w-fit items-center rounded-control bg-accent px-4 font-semibold text-white"
            onClick={handleRetry}
          >
            Reintentar
          </button>
        </div>
      ) : null}
      {usersState.status === 'succeeded' && users.length === 0 ? (
        <StatusMessage kind="empty" message="No hay usuarios para mostrar." />
      ) : null}
      {usersState.status === 'succeeded' && users.length > 0 ? (
        <ul className="grid list-none gap-3 p-0">
          {users.map(function renderUser(user) {
            return (
              <li key={user.id}>
                <Card>
                  <Link className={linkClass} to={`/usuarios/${user.id}`}>
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                        <UserIcon className="h-4 w-4" />
                      </span>
                      <span className="font-semibold">{user.name}</span>
                    </span>
                    <span className="text-sm text-muted">
                      {user.activeLoans} préstamo{user.activeLoans === 1 ? '' : 's'} activo
                      {user.activeLoans === 1 ? '' : 's'}
                    </span>
                  </Link>
                </Card>
              </li>
            );
          })}
        </ul>
      ) : null}
    </section>
  );
}
