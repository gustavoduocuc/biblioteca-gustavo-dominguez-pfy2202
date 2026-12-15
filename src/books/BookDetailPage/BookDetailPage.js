import { useParams } from 'react-router';
import { useBookDetail } from '../../graphql/bookDetail';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { TextLink } from '../../ui/TextLink/TextLink';
import { CopyStatus } from '../CopyStatus/CopyStatus';
import { DateLabel } from '../DateLabel/DateLabel';
import { IsbnTag } from '../IsbnTag/IsbnTag';

export function BookDetailPage() {
  const params = useParams();
  const remote = useBookDetail(params.isbn);

  if (remote.isLoading) {
    return <StatusMessage kind="loading" message="Cargando libro…" />;
  }

  if (remote.errorMessage) {
    const isNotFound = /no encontramos ese libro/i.test(remote.errorMessage);
    if (isNotFound) {
      return (
        <StatusMessage
          kind="empty"
          message="No encontramos ese libro."
          backTo="/libros"
          backLabel="Volver a libros"
        />
      );
    }
    return (
      <div className="flex flex-col gap-3">
        <StatusMessage kind="error" message={remote.errorMessage} />
        <button
          type="button"
          className="inline-flex min-h-11 w-fit items-center rounded-control bg-accent px-4 font-semibold text-white"
          onClick={() => remote.refetch()}
        >
          Reintentar
        </button>
      </div>
    );
  }

  if (!remote.book) {
    return (
      <StatusMessage
        kind="empty"
        message="No encontramos ese libro."
        backTo="/libros"
        backLabel="Volver a libros"
      />
    );
  }

  const book = remote.book;

  return (
    <article className="flex max-w-reading flex-col gap-section">
      <div className="flex flex-col gap-3">
        <PageTitle>{book.title}</PageTitle>
        <p className="text-base text-muted">{book.author}</p>
        <IsbnTag isbn={book.isbn} />
        <CopyStatus copies={book.copies} />
      </div>

      <section className="flex flex-col gap-3" aria-labelledby="active-loans-heading">
        <h2 id="active-loans-heading" className="font-serif text-xl font-bold text-text">
          Préstamos activos
        </h2>
        {book.activeLoans.length === 0 ? (
          <p className="text-sm text-muted">Nadie tiene una copia prestada hoy.</p>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {book.activeLoans.map(function renderActive(loan) {
              return (
                <li key={`${loan.user.id}-${loan.loanDate}`} className="flex flex-col gap-1 text-sm">
                  <TextLink to={`/usuarios/${loan.user.id}`}>{loan.user.name}</TextLink>
                  <p className="m-0 text-muted">
                    Prestado el <DateLabel value={loan.loanDate} /> · Vence el{' '}
                    <DateLabel value={loan.dueDate} />
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="history-heading">
        <h2 id="history-heading" className="font-serif text-xl font-bold text-text">
          Historial
        </h2>
        {book.loanHistory.length === 0 ? (
          <p className="text-sm text-muted">Aún no hay préstamos devueltos.</p>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {book.loanHistory.map(function renderHistory(loan) {
              return (
                <li
                  key={`${loan.user.id}-${loan.loanDate}-${loan.returnedAt}`}
                  className="flex flex-col gap-1 text-sm"
                >
                  <TextLink to={`/usuarios/${loan.user.id}`}>{loan.user.name}</TextLink>
                  <p className="m-0 text-muted">
                    Prestado el <DateLabel value={loan.loanDate} /> · Devuelto el{' '}
                    <DateLabel value={loan.returnedAt} />
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </article>
  );
}
