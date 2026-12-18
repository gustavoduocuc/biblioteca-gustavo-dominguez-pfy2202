import { useEffect } from 'react';
import { fetchGenres } from '../../catalog/catalogSlice';
import { selectGenre } from '../../filters/filtersSlice';
import { useGenreSearchParam } from '../../filters/useGenreSearchParam';
import { useBooksByGenre } from '../../graphql/booksByGenre';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { BooksStackIcon } from '../../ui/icons';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { BookList } from '../BookList/BookList';
import { GenreSelect } from '../GenreSelect/GenreSelect';

export function BooksPage() {
  const dispatch = useAppDispatch();
  const genre = useAppSelector(selectGenre);
  const remote = useBooksByGenre(genre);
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

  function handleRetry() {
    remote.refetch();
  }

  return (
    <section className="flex flex-col gap-section">
      <div className="flex items-start gap-6">
        <div className="flex flex-1 flex-col gap-3">
          <PageTitle>Libros</PageTitle>
          <p className="max-w-reading text-base text-muted">
            Filtra el catálogo por género. Se muestran hasta 10 títulos.
          </p>
          <div className="max-w-reading">
            <GenreSelect />
          </div>
        </div>
        <BooksStackIcon className="hidden h-28 w-28 shrink-0 text-accent opacity-20 md:block" />
      </div>
      {remote.isLoading && <StatusMessage kind="loading" message="Cargando libros…" />}
      {!remote.isLoading && remote.errorMessage && (
        <div className="flex flex-col gap-3">
          <StatusMessage kind="error" message={remote.errorMessage} />
          <button
            type="button"
            className="inline-flex min-h-11 w-fit items-center rounded-control bg-accent px-4 font-semibold text-white"
            onClick={handleRetry}
          >
            Reintentar
          </button>
        </div>
      )}
      {!remote.isLoading && !remote.errorMessage && remote.books.length === 0 && (
        <StatusMessage kind="empty" message="No hay libros en este género." />
      )}
      {!remote.isLoading && !remote.errorMessage && remote.books.length > 0 && (
        <BookList items={remote.books} total={remote.total} />
      )}
    </section>
  );
}
