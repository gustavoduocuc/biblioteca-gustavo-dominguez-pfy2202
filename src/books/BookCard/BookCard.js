import { Link } from 'react-router';
import { Card } from '../../ui/Card/Card';
import { focusRingClass } from '../../ui/focusRing';

const linkClass = `flex h-full flex-col gap-1 p-4 transition-colors duration-200 hover:border-accent ${focusRingClass}`;

export function BookCard(props) {
  const book = props.book;

  return (
    <Card as="article" className="h-full">
      <Link className={linkClass} to={`/libros/${book.isbn}`}>
        <h3 className="font-serif text-lg font-bold text-text">{book.title}</h3>
        <p className="text-sm text-muted">{book.author}</p>
        <p className="text-sm text-muted">ISBN {book.isbn}</p>
        <p className="text-sm text-text">
          Prestadas {book.copies.borrowed} · Disponibles {book.copies.available}
        </p>
      </Link>
    </Card>
  );
}
