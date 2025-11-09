import { useEffect, useCallback } from 'react';
import { useQuery as useApolloQuery } from '@apollo/client';
import { SEARCH_PULL_REQUESTS, GET_CURRENT_USER } from '@/lib/apollo/queries';
import { useSettingsStore } from '@/stores/useSettingsStore';
import { usePRStore } from '@/stores/usePRStore';
import { cachePRs } from '@/lib/cache/db';
import type { PullRequest } from '@/types/github';

export const usePRData = () => {
  const githubToken = useSettingsStore((state) => state.githubToken);
  const repoRegex = useSettingsStore((state) => state.repoRegex);
  const setMyPRs = usePRStore((state) => state.setMyPRs);
  const setReviewRequested = usePRStore((state) => state.setReviewRequested);
  const setLoading = usePRStore((state) => state.setLoading);
  const setError = usePRStore((state) => state.setError);
  const setLastFetch = usePRStore((state) => state.setLastFetch);

  // Get current user
  const { data: userData } = useApolloQuery(GET_CURRENT_USER, {
    skip: !githubToken,
  });

  const currentUser = userData?.viewer?.login;

  // Build queries
  const myPRsQuery = currentUser
    ? `is:pr is:open author:${currentUser} ${repoRegex !== '.*' ? `repo:${repoRegex}` : ''}`
    : '';

  const reviewRequestedQuery = currentUser
    ? `is:pr is:open review-requested:${currentUser} ${repoRegex !== '.*' ? `repo:${repoRegex}` : ''}`
    : '';

  // Fetch My PRs
  const {
    data: myPRsData,
    loading: myPRsLoading,
    error: myPRsError,
    refetch: refetchMyPRs,
  } = useApolloQuery(SEARCH_PULL_REQUESTS, {
    variables: {
      query: myPRsQuery,
      first: 50,
    },
    skip: !githubToken || !currentUser,
    fetchPolicy: 'cache-first',
  });

  // Fetch Review Requested PRs
  const {
    data: reviewRequestedData,
    loading: reviewRequestedLoading,
    error: reviewRequestedError,
    refetch: refetchReviewRequested,
  } = useApolloQuery(SEARCH_PULL_REQUESTS, {
    variables: {
      query: reviewRequestedQuery,
      first: 50,
    },
    skip: !githubToken || !currentUser,
    fetchPolicy: 'cache-first',
  });

  const fetchPRs = useCallback(async () => {
    if (!githubToken || !currentUser) {
      return;
    }

    setLoading({ loading: true });
    setError({ error: null });

    try {
      const [myPRsResult, reviewRequestedResult] = await Promise.all([
        refetchMyPRs(),
        refetchReviewRequested(),
      ]);

      const myPRs = (myPRsResult.data?.search?.nodes || []) as PullRequest[];
      const reviewRequested = (reviewRequestedResult.data?.search?.nodes || []) as PullRequest[];

      // Cache PRs
      await Promise.all([
        cachePRs({ prs: myPRs }),
        cachePRs({ prs: reviewRequested }),
      ]);

      setMyPRs({ prs: myPRs });
      setReviewRequested({ prs: reviewRequested });
      setLastFetch({ timestamp: Date.now() });
    } catch (error) {
      console.error('Failed to fetch PRs:', error);
      setError({ error: 'Failed to fetch pull requests' });
    } finally {
      setLoading({ loading: false });
    }
  }, [
    githubToken,
    currentUser,
    refetchMyPRs,
    refetchReviewRequested,
    setMyPRs,
    setReviewRequested,
    setLoading,
    setError,
    setLastFetch,
  ]);

  // Initial fetch
  useEffect(() => {
    if (myPRsData) {
      const prs = (myPRsData.search?.nodes || []) as PullRequest[];
      setMyPRs({ prs });
      cachePRs({ prs });
    }
  }, [myPRsData, setMyPRs]);

  useEffect(() => {
    if (reviewRequestedData) {
      const prs = (reviewRequestedData.search?.nodes || []) as PullRequest[];
      setReviewRequested({ prs });
      cachePRs({ prs });
    }
  }, [reviewRequestedData, setReviewRequested]);

  useEffect(() => {
    setLoading({ loading: myPRsLoading || reviewRequestedLoading });
  }, [myPRsLoading, reviewRequestedLoading, setLoading]);

  useEffect(() => {
    if (myPRsError || reviewRequestedError) {
      setError({ error: 'Failed to fetch pull requests' });
    }
  }, [myPRsError, reviewRequestedError, setError]);

  return {
    fetchPRs,
    isLoading: myPRsLoading || reviewRequestedLoading,
    error: myPRsError || reviewRequestedError,
  };
};

