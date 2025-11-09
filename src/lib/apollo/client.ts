import { ApolloClient, InMemoryCache, HttpLink, from, NormalizedCacheObject } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

let apolloClient: ApolloClient<NormalizedCacheObject> | null = null;

export const createApolloClient = ({ token }: { token: string }) => {
  const httpLink = new HttpLink({
    uri: 'https://api.github.com/graphql',
  });

  const authLink = setContext((_, { headers }) => {
    return {
      headers: {
        ...headers,
        authorization: token ? `Bearer ${token}` : '',
      },
    };
  });

  return new ApolloClient({
    link: from([authLink, httpLink]),
    cache: new InMemoryCache(),
    defaultOptions: {
      watchQuery: {
        fetchPolicy: 'cache-first',
      },
      query: {
        fetchPolicy: 'cache-first',
      },
    },
  });
};

export const getApolloClient = ({ token }: { token: string }) => {
  if (!apolloClient || !token) {
    apolloClient = createApolloClient({ token });
  }
  return apolloClient;
};

export const resetApolloClient = () => {
  apolloClient = null;
};

