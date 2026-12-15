import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

export const USER_LOANS = gql`
  query UserLoans($id: ID!) {
    user(id: $id) {
      id
      name
      loans {
        loanDate
        dueDate
        returnedAt
        book {
          isbn
          title
          author
        }
      }
    }
  }
`;

export function useUserLoans(id) {
  const result = useQuery(USER_LOANS, {
    variables: { id },
    skip: !id,
  });

  return {
    isLoading: result.loading,
    errorMessage: result.error?.message ?? null,
    user: result.data?.user ?? null,
    refetch: result.refetch,
  };
}
