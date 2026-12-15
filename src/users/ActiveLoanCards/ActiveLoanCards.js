import { DateLabel } from '../../books/DateLabel/DateLabel';
import { IsbnTag } from '../../books/IsbnTag/IsbnTag';
import { isLoanOverdue } from '../../domain/loanOverdue';
import { Card } from '../../ui/Card/Card';
import { TextLink } from '../../ui/TextLink/TextLink';

export function ActiveLoanCards(props) {
  const today = props.today;
  const loans = props.loans;

  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
      {loans.map(function renderCard(loan) {
        const overdue = isLoanOverdue(loan.dueDate, today);
        return (
          <li key={`${loan.book.isbn}-${loan.loanDate}`}>
            <Card className={overdue ? 'border-danger/40' : undefined}>
              <div className="flex flex-col gap-2 p-4 text-sm">
                <TextLink to={`/libros/${loan.book.isbn}`}>{loan.book.title}</TextLink>
                <p className="m-0 text-muted">{loan.book.author}</p>
                <IsbnTag isbn={loan.book.isbn} />
                <p className="m-0 text-muted">
                  Prestado el <DateLabel value={loan.loanDate} /> · Vence el{' '}
                  <DateLabel value={loan.dueDate} />
                </p>
                {overdue ? <p className="m-0 font-semibold text-danger">Vencido</p> : null}
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
