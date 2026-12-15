export function booksByGenre(books, genre, limit = 10) {
  return books
    .filter(function matchesGenre(book) {
      return book.genre === genre;
    })
    .slice(0, limit);
}
