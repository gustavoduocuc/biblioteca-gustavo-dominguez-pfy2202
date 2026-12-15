import { graphql, http, HttpResponse } from 'msw';
import { books } from '../data/books';
import { genres } from '../data/genres';
import { loans } from '../data/loans';
import { users } from '../data/users';
import { loansForBook } from '../domain/bookLoans';
import { booksByGenre } from '../domain/books';
import { getCopyStatus } from '../domain/copies';
import { getActiveLoans } from '../domain/loans';
import { loansForUser } from '../domain/userLoans';
import { isMockFailing } from './mockFailure';

function failureResponse() {
  return HttpResponse.json({ message: 'Error simulado del servidor.' }, { status: 500 });
}

function graphqlError(message) {
  return HttpResponse.json({ errors: [{ message }] });
}

function parseLimit(value) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return 10;
  }
  return parsed;
}

function genreExists(genreId) {
  return genres.some(function matches(genre) {
    return genre.id === genreId;
  });
}

function bookSummary(book) {
  const copies = getCopyStatus(book, loans);
  return {
    isbn: book.isbn,
    title: book.title,
    author: book.author,
    genre: book.genre,
    copies,
  };
}

function catalogBook(book) {
  const summary = bookSummary(book);
  const loanGroups = loansForBook(book.isbn, loans, users);
  return {
    ...summary,
    activeLoans: loanGroups.activeLoans,
  };
}

function activeLoanCount(userId) {
  return getActiveLoans(loans).filter(function matchesUser(loan) {
    return loan.userId === userId;
  }).length;
}

export const handlers = [
  http.get('/api/genres', function genresHandler() {
    if (isMockFailing('genres')) {
      return failureResponse();
    }
    return HttpResponse.json(genres);
  }),

  http.get('/api/books', function booksHandler({ request }) {
    if (isMockFailing('books')) {
      return failureResponse();
    }

    const url = new URL(request.url);
    const genre = url.searchParams.get('genre');
    const limit = parseLimit(url.searchParams.get('limit'));
    const matching = genre
      ? books.filter(function matchesGenre(book) {
          return book.genre === genre;
        })
      : books;
    const selected = genre ? booksByGenre(books, genre, limit) : matching.slice(0, limit);

    return HttpResponse.json({
      genre: genre || null,
      total: matching.length,
      books: selected.map(bookSummary),
    });
  }),

  http.get('/api/users', function usersHandler() {
    if (isMockFailing('users')) {
      return failureResponse();
    }

    return HttpResponse.json(
      users.map(function toSummary(user) {
        return {
          id: user.id,
          name: user.name,
          activeLoans: activeLoanCount(user.id),
        };
      })
    );
  }),

  graphql.query('BooksByGenre', function booksByGenreHandler(info) {
    if (isMockFailing('booksByGenre')) {
      return graphqlError('Error simulado del servidor.');
    }

    const genre = info.variables?.genre ?? null;
    const limit = parseLimit(info.variables?.limit);

    if (genre !== null && !genreExists(genre)) {
      return graphqlError('No encontramos ese género.');
    }

    const matching = genre
      ? books.filter(function matchesGenre(book) {
          return book.genre === genre;
        })
      : books;
    const selected = genre ? booksByGenre(books, genre, limit) : matching.slice(0, limit);

    return HttpResponse.json({
      data: {
        booksByGenre: {
          genre,
          total: matching.length,
          books: selected.map(catalogBook),
        },
      },
    });
  }),

  graphql.query('BookDetail', function bookDetailHandler(info) {
    if (isMockFailing('bookDetail')) {
      return graphqlError('Error simulado del servidor.');
    }

    const isbn = info.variables?.isbn;
    const book = books.find(function matchesIsbn(item) {
      return item.isbn === isbn;
    });

    if (!book) {
      return graphqlError('No encontramos ese libro.');
    }

    const loanGroups = loansForBook(book.isbn, loans, users);

    return HttpResponse.json({
      data: {
        book: {
          ...catalogBook(book),
          loanHistory: loanGroups.loanHistory,
        },
      },
    });
  }),

  graphql.query('UserLoans', function userLoansHandler(info) {
    if (isMockFailing('userLoans')) {
      return graphqlError('Error simulado del servidor.');
    }

    const id = info.variables?.id;
    const user = users.find(function matchesId(item) {
      return item.id === id;
    });

    if (!user) {
      return graphqlError('No encontramos a esa persona.');
    }

    const loanGroups = loansForUser(user.id, loans, books);
    const flatLoans = loanGroups.activeLoans.concat(loanGroups.loanHistory);

    return HttpResponse.json({
      data: {
        user: {
          id: user.id,
          name: user.name,
          loans: flatLoans,
        },
      },
    });
  }),
];
