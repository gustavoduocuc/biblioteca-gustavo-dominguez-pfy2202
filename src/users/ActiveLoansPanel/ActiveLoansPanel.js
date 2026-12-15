import { EmptyState } from '../../ui/EmptyState/EmptyState';
import { ActiveLoanCards } from '../ActiveLoanCards/ActiveLoanCards';
import { ActiveLoansTable } from '../ActiveLoansTable/ActiveLoansTable';

export function ActiveLoansPanel(props) {
  const loans = props.loans;
  const today = props.today;

  if (loans.length === 0) {
    return <EmptyState message="No tiene préstamos activos." />;
  }

  return (
    <div className="flex flex-col gap-3">
      <ActiveLoansTable loans={loans} today={today} />
      <ActiveLoanCards loans={loans} today={today} />
    </div>
  );
}
