import { BookCard } from '../BookCard/BookCard';

export function BookList(props) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">
        Mostrando {props.items.length} de {props.total}
      </p>
      <ul className="grid list-none gap-4 p-0 sm:grid-cols-2">
        {props.items.map(function renderBook(book) {
          return (
            <li key={book.isbn}>
              <BookCard book={book} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
