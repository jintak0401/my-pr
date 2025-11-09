import { gql } from '@apollo/client';

export const SEARCH_PULL_REQUESTS = gql`
  query SearchPullRequests($query: String!, $first: Int!) {
    search(query: $query, type: ISSUE, first: $first) {
      nodes {
        ... on PullRequest {
          id
          number
          title
          state
          isDraft
          createdAt
          updatedAt
          author {
            login
            ... on User {
              avatarUrl
            }
          }
          repository {
            nameWithOwner
            name
            owner {
              login
            }
          }
          baseRefName
          headRefName
          additions
          deletions
          reviewDecision
          reviews(first: 100) {
            nodes {
              id
              state
              author {
                login
              }
              createdAt
            }
          }
          url
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export const GET_PR_FILES = gql`
  query GetPRFiles($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        files(first: 100) {
          nodes {
            path
            additions
            deletions
          }
        }
      }
    }
  }
`;

export const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    viewer {
      login
      avatarUrl
    }
  }
`;

