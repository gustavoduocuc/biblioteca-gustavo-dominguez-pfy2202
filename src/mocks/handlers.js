import { http, HttpResponse } from 'msw';
import { books } from '../data/books';
import { genres } from '../data/genres';
import { loans } from '../data/loans';
import { users } from '../data/users';
import { booksByGenre } from '../domain/books';
import { getCopyStatus } from '../domain/copies';
import { getActiveLoans } from '../domain/loans';
import { isMockFailing } from './mockFailure';

function failureResponse() {
  return HttpResponse.json({ message: 'Error simulado del servidor.' }, { status: 500 });
}

function parseLimit(value) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return 10;
  }
  return parsed;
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
];
