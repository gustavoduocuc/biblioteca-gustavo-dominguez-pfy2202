import { DateLabel } from '../../books/DateLabel/DateLabel';
import { IsbnTag } from '../../books/IsbnTag/IsbnTag';
import { TextLink } from '../../ui/TextLink/TextLink';

export function LoanHistoryList(props) {
  const loans = props.loans;

  if (loans.length === 0) {
    return <p className="m-0 text-sm text-muted">Aún no hay préstamos devueltos.</p>;
  }

  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {loans.map(function renderHistory(loan) {
        return (
          <li
            key={`${loan.book.isbn}-${loan.loanDate}-${loan.returnedAt}`}
            className="flex flex-col gap-1 text-sm"
          >
            <TextLink to={`/libros/${loan.book.isbn}`}>{loan.book.title}</TextLink>
            <p className="m-0 text-muted">{loan.book.author}</p>
            <IsbnTag isbn={loan.book.isbn} />
            <p className="m-0 text-muted">
              Prestado el <DateLabel value={loan.loanDate} /> · Devuelto el{' '}
              <DateLabel value={loan.returnedAt} />
            </p>
          </li>
        );
      })}
    </ul>
  );
}
