import { useEffect } from 'react';
import { fetchBooksSummary, fetchGenres, selectBooksView } from '../../catalog/catalogSlice';
import { selectGenre } from '../../filters/filtersSlice';
import { useGenreSearchParam } from '../../filters/useGenreSearchParam';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { BookList } from '../BookList/BookList';
import { GenreSelect } from '../GenreSelect/GenreSelect';

export function BooksPage() {
  const dispatch = useAppDispatch();
  const genre = useAppSelector(selectGenre);
  const view = useAppSelector(selectBooksView);
  useGenreSearchParam();

  useEffect(
    function loadGenres() {
      const promise = dispatch(fetchGenres());
      return function cancel() {
        promise.abort();
      };
    },
    [dispatch]
  );

  useEffect(
    function loadBooks() {
      const promise = dispatch(fetchBooksSummary({ genre }));
      return function cancel() {
        promise.abort();
      };
    },
    [dispatch, genre]
  );

  function handleRetry() {
    dispatch(fetchBooksSummary({ genre }));
  }

  return (
    <section className="flex flex-col gap-section">
      <div className="flex max-w-reading flex-col gap-3">
        <PageTitle>Libros</PageTitle>
        <p className="text-base text-muted">Filtra el catálogo por género. Se muestran hasta 10 títulos.</p>
        <GenreSelect />
      </div>
      {view.kind === 'loading' && <StatusMessage kind="loading" message="Cargando libros…" />}
      {view.kind === 'error' && (
        <div className="flex flex-col gap-3">
          <StatusMessage kind="error" message={view.error} />
          <button
            type="button"
            className="inline-flex min-h-11 w-fit items-center rounded-control bg-accent px-4 font-semibold text-white"
            onClick={handleRetry}
          >
            Reintentar
          </button>
        </div>
      )}
      {view.kind === 'empty' && (
        <StatusMessage kind="empty" message="No hay libros en este género." />
      )}
      {view.kind === 'data' && <BookList items={view.items} total={view.total} />}
    </section>
  );
}
