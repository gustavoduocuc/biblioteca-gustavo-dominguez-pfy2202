import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

export const BOOKS_BY_GENRE = gql`
  query BooksByGenre($genre: String, $limit: Int) {
    booksByGenre(genre: $genre, limit: $limit) {
      genre
      total
      books {
        isbn
        title
        author
        copies {
          total
          borrowed
          available
        }
        activeLoans {
          loanDate
          dueDate
          user {
            id
            name
          }
        }
      }
    }
  }
`;

export function useBooksByGenre(genre) {
  const result = useQuery(BOOKS_BY_GENRE, {
    variables: { genre, limit: 10 },
  });

  const payload = result.data?.booksByGenre;

  return {
    isLoading: result.loading,
    errorMessage: result.error?.message ?? null,
    books: payload?.books ?? [],
    total: payload?.total ?? 0,
    genre: payload?.genre ?? genre ?? null,
    refetch: result.refetch,
  };
}
