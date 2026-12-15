import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { fetchUsers, selectUsersState } from '../usersSlice';

export function UserDetailPage() {
  const params = useParams();
  const dispatch = useAppDispatch();
  const usersState = useAppSelector(selectUsersState);

  useEffect(
    function loadUsers() {
      const promise = dispatch(fetchUsers());
      return function cancel() {
        promise.abort();
      };
    },
    [dispatch]
  );

  const user = usersState.items.find(function matches(item) {
    return item.id === params.id;
  });

  if (usersState.status === 'loading' || usersState.status === 'idle') {
    return <StatusMessage kind="loading" message="Cargando usuario…" />;
  }

  if (usersState.status === 'failed') {
    return <StatusMessage kind="error" message={usersState.error} />;
  }

  if (!user) {
    return (
      <StatusMessage
        kind="empty"
        message="No encontramos a esa persona."
        backTo="/usuarios"
        backLabel="Volver a usuarios"
      />
    );
  }

  return (
    <article className="flex max-w-reading flex-col gap-3">
      <PageTitle>{user.name}</PageTitle>
      <p className="text-base text-muted">
        {user.activeLoans} préstamo{user.activeLoans === 1 ? '' : 's'} activo
        {user.activeLoans === 1 ? '' : 's'}
      </p>
    </article>
  );
}
