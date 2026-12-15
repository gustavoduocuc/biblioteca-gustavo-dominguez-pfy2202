import { useEffect } from 'react';
import { useParams } from 'react-router';
import { fetchBooksSummary, selectBooksState } from '../../catalog/catalogSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';

export function BookDetailPage() {
  const params = useParams();
  const dispatch = useAppDispatch();
  const books = useAppSelector(selectBooksState);

  useEffect(
    function loadBooks() {
      const promise = dispatch(fetchBooksSummary({ limit: 100 }));
      return function cancel() {
        promise.abort();
      };
    },
    [dispatch]
  );

  const book = books.items.find(function matches(item) {
    return item.isbn === params.isbn;
  });

  if (books.status === 'loading' || books.status === 'idle') {
    return <StatusMessage kind="loading" message="Cargando libro…" />;
  }

  if (books.status === 'failed') {
    return <StatusMessage kind="error" message={books.error} />;
  }

  if (!book) {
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
    <article className="flex max-w-reading flex-col gap-3">
      <PageTitle>{book.title}</PageTitle>
      <p className="text-base text-muted">{book.author}</p>
      <p className="text-sm text-muted">ISBN {book.isbn}</p>
      <p className="text-sm">
        Prestadas {book.copies.borrowed} · Disponibles {book.copies.available} de {book.copies.total}
      </p>
    </article>
  );
}
