export type Theme = 'light' | 'dark' | 'system';
export type ViewMode = 'popup' | 'sidepanel';
export type Language = 'ko' | 'en';
export type SortBy = 'createdAt' | 'updatedAt' | 'lineDiff';
export type SortOrder = 'asc' | 'desc';

export interface ExcludeFilesConfig {
  [repoPattern: string]: string[]; // repo regex pattern -> file patterns
}

export interface Settings {
  githubToken: string;
  repoRegex: string;
  excludeFiles: ExcludeFilesConfig;
  theme: Theme;
  viewMode: ViewMode;
  language: Language;
}

export interface FilterOptions {
  sortBy: SortBy;
  sortOrder: SortOrder;
  hideDraft: boolean;
}

