import { TextLink } from '../../ui/TextLink/TextLink';

export function BorrowerList(props) {
  const loans = props.activeLoans ?? [];
  if (loans.length === 0) {
    return null;
  }

  return (
    <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm">
      {loans.map(function renderLoan(loan) {
        return (
          <li key={`${loan.user.id}-${loan.loanDate}`}>
            <TextLink to={`/usuarios/${loan.user.id}`}>{loan.user.name}</TextLink>
          </li>
        );
      })}
    </ul>
  );
}
