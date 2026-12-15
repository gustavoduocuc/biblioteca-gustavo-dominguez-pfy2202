import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

export const BOOK_DETAIL = gql`
  query BookDetail($isbn: String!) {
    book(isbn: $isbn) {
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
      loanHistory {
        loanDate
        dueDate
        returnedAt
        user {
          id
          name
        }
      }
    }
  }
`;

export function useBookDetail(isbn) {
  const result = useQuery(BOOK_DETAIL, {
    variables: { isbn },
    skip: !isbn,
  });

  return {
    isLoading: result.loading,
    errorMessage: result.error?.message ?? null,
    book: result.data?.book ?? null,
    refetch: result.refetch,
  };
}
