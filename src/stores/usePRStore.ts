import { create } from 'zustand';
import type { PullRequest } from '@/types/github';
import type { FilterOptions } from '@/types/settings';

interface PRStore extends FilterOptions {
  myPRs: PullRequest[];
  reviewRequested: PullRequest[];
  isLoading: boolean;
  lastFetch: number | null;
  error: string | null;
  setMyPRs: ({ prs }: { prs: PullRequest[] }) => void;
  setReviewRequested: ({ prs }: { prs: PullRequest[] }) => void;
  setSortBy: ({ sortBy }: { sortBy: FilterOptions['sortBy'] }) => void;
  setSortOrder: ({ sortOrder }: { sortOrder: FilterOptions['sortOrder'] }) => void;
  setHideDraft: ({ hide }: { hide: boolean }) => void;
  setLoading: ({ loading }: { loading: boolean }) => void;
  setError: ({ error }: { error: string | null }) => void;
  setLastFetch: ({ timestamp }: { timestamp: number }) => void;
  reset: () => void;
}

const defaultState = {
  myPRs: [],
  reviewRequested: [],
  sortBy: 'updatedAt' as const,
  sortOrder: 'desc' as const,
  hideDraft: false,
  isLoading: false,
  lastFetch: null,
  error: null,
};

export const usePRStore = create<PRStore>((set) => ({
  ...defaultState,
  setMyPRs: ({ prs }) => {
    set({ myPRs: prs });
  },
  setReviewRequested: ({ prs }) => {
    set({ reviewRequested: prs });
  },
  setSortBy: ({ sortBy }) => {
    set({ sortBy });
  },
  setSortOrder: ({ sortOrder }) => {
    set({ sortOrder });
  },
  setHideDraft: ({ hide }) => {
    set({ hideDraft: hide });
  },
  setLoading: ({ loading }) => {
    set({ isLoading: loading });
  },
  setError: ({ error }) => {
    set({ error });
  },
  setLastFetch: ({ timestamp }) => {
    set({ lastFetch: timestamp });
  },
  reset: () => {
    set(defaultState);
  },
}));

