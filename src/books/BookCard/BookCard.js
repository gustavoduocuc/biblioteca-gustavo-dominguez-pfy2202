import { Link } from 'react-router';
import { Card } from '../../ui/Card/Card';
import { focusRingClass } from '../../ui/focusRing';
import { BorrowerList } from '../BorrowerList/BorrowerList';
import { CopyStatus } from '../CopyStatus/CopyStatus';
import { IsbnTag } from '../IsbnTag/IsbnTag';

const linkClass = `flex flex-col gap-1 p-4 transition-colors duration-200 hover:border-accent ${focusRingClass}`;

export function BookCard(props) {
  const book = props.book;
  const hasBorrowers = (book.activeLoans ?? []).length > 0;

  return (
    <Card as="article" className="h-full">
      <div className="flex h-full flex-col">
        <Link className={linkClass} to={`/libros/${book.isbn}`}>
          <h3 className="font-serif text-lg font-bold text-text">{book.title}</h3>
          <p className="text-sm text-muted">{book.author}</p>
          <IsbnTag isbn={book.isbn} />
          <CopyStatus copies={book.copies} />
        </Link>
        {hasBorrowers ? (
          <div className="flex flex-col gap-1 border-t border-line px-4 pb-4 pt-2">
            <p className="text-xs font-semibold text-muted">Prestado hoy a</p>
            <BorrowerList activeLoans={book.activeLoans} />
          </div>
        ) : null}
      </div>
    </Card>
  );
}
