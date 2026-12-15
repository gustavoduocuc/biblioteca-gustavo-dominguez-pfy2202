import { DateLabel } from '../../books/DateLabel/DateLabel';
import { IsbnTag } from '../../books/IsbnTag/IsbnTag';
import { isLoanOverdue } from '../../domain/loanOverdue';
import { TextLink } from '../../ui/TextLink/TextLink';

export function ActiveLoansTable(props) {
  const today = props.today;
  const loans = props.loans;

  return (
    <table className="hidden w-full border-collapse text-left text-sm md:table">
      <thead>
        <tr className="border-b border-field text-muted">
          <th className="px-2 py-2 font-semibold">Título</th>
          <th className="px-2 py-2 font-semibold">Autor</th>
          <th className="px-2 py-2 font-semibold">ISBN</th>
          <th className="px-2 py-2 font-semibold">Préstamo</th>
          <th className="px-2 py-2 font-semibold">Devolución</th>
        </tr>
      </thead>
      <tbody>
        {loans.map(function renderRow(loan) {
          const overdue = isLoanOverdue(loan.dueDate, today);
          return (
            <tr
              key={`${loan.book.isbn}-${loan.loanDate}`}
              className={overdue ? 'border-b border-field bg-danger/5' : 'border-b border-field'}
            >
              <td className="px-2 py-3 align-top">
                <TextLink to={`/libros/${loan.book.isbn}`}>{loan.book.title}</TextLink>
                {overdue ? (
                  <p className="m-0 mt-1 text-xs font-semibold text-danger">Vencido</p>
                ) : null}
              </td>
              <td className="px-2 py-3 align-top text-muted">{loan.book.author}</td>
              <td className="px-2 py-3 align-top">
                <IsbnTag isbn={loan.book.isbn} />
              </td>
              <td className="px-2 py-3 align-top">
                <DateLabel value={loan.loanDate} />
              </td>
              <td className="px-2 py-3 align-top">
                <DateLabel value={loan.dueDate} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
