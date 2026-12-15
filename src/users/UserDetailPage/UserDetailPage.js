import { useParams } from 'react-router';
import { useUserLoans } from '../../graphql/userLoans';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { ActiveLoansPanel } from '../ActiveLoansPanel/ActiveLoansPanel';
import { LoanHistoryList } from '../LoanHistoryList/LoanHistoryList';

function todayIso() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function splitLoans(loans) {
  return {
    activeLoans: loans.filter(function isActive(loan) {
      return loan.returnedAt === null;
    }),
    loanHistory: loans.filter(function isReturned(loan) {
      return loan.returnedAt !== null;
    }),
  };
}

export function UserDetailPage(props) {
  const params = useParams();
  const remote = useUserLoans(params.id);
  const today = props.today ?? todayIso();

  if (remote.isLoading) {
    return <StatusMessage kind="loading" message="Cargando usuario…" />;
  }

  if (remote.errorMessage) {
    const isNotFound = /no encontramos a esa persona/i.test(remote.errorMessage);
    if (isNotFound) {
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

  if (!remote.user) {
    return (
      <StatusMessage
        kind="empty"
        message="No encontramos a esa persona."
        backTo="/usuarios"
        backLabel="Volver a usuarios"
      />
    );
  }

  const groups = splitLoans(remote.user.loans);

  return (
    <article className="flex flex-col gap-section">
      <div className="flex max-w-reading flex-col gap-3">
        <PageTitle>{remote.user.name}</PageTitle>
        <p className="text-base text-muted">
          {groups.activeLoans.length} préstamo{groups.activeLoans.length === 1 ? '' : 's'} activo
          {groups.activeLoans.length === 1 ? '' : 's'}
        </p>
      </div>

      <section className="flex flex-col gap-3" aria-labelledby="active-loans-heading">
        <h2 id="active-loans-heading" className="font-serif text-xl font-bold text-text">
          Préstamos activos
        </h2>
        <ActiveLoansPanel loans={groups.activeLoans} today={today} />
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="history-heading">
        <h2 id="history-heading" className="font-serif text-xl font-bold text-text">
          Historial
        </h2>
        <LoanHistoryList loans={groups.loanHistory} />
      </section>
    </article>
  );
}
