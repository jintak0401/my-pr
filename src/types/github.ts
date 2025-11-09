export interface GitHubUser {
  login: string;
  avatarUrl?: string;
}

export interface GitHubRepository {
  nameWithOwner: string;
  name: string;
  owner: {
    login: string;
  };
}

export type ReviewState =
  | 'APPROVED'
  | 'CHANGES_REQUESTED'
  | 'COMMENTED'
  | 'DISMISSED'
  | 'PENDING';
export type PRState = 'OPEN' | 'CLOSED' | 'MERGED';
export type ReviewDecision =
  | 'APPROVED'
  | 'CHANGES_REQUESTED'
  | 'REVIEW_REQUIRED'
  | null;

export interface Review {
  id: string;
  state: ReviewState;
  author: GitHubUser;
  createdAt: string;
}

export interface PRFile {
  path: string;
  additions: number;
  deletions: number;
}

export interface PullRequest {
  id: string;
  number: number;
  title: string;
  state: PRState;
  isDraft: boolean;
  createdAt: string;
  updatedAt: string;
  author: GitHubUser;
  repository: GitHubRepository;
  baseRefName: string;
  headRefName: string;
  additions: number;
  deletions: number;
  reviewDecision: ReviewDecision;
  reviews?: {
    nodes: Review[];
  };
  url: string;
  files?: PRFile[];
}

export interface PRSearchResult {
  search: {
    nodes: PullRequest[];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string | null;
    };
  };
}
