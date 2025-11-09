import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Settings } from '@/types/settings';

interface SettingsStore extends Settings {
  setGithubToken: ({ token }: { token: string }) => void;
  setRepoRegex: ({ regex }: { regex: string }) => void;
  setExcludeFiles: ({ repoPattern, patterns }: { repoPattern: string; patterns: string[] }) => void;
  removeExcludeFiles: ({ repoPattern }: { repoPattern: string }) => void;
  setTheme: ({ theme }: { theme: Settings['theme'] }) => void;
  setViewMode: ({ mode }: { mode: Settings['viewMode'] }) => void;
  setLanguage: ({ language }: { language: Settings['language'] }) => void;
  reset: () => void;
}

const defaultSettings: Settings = {
  githubToken: '',
  repoRegex: '.*',
  excludeFiles: {},
  theme: 'system',
  viewMode: 'popup',
  language: 'en',
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      ...defaultSettings,
      setGithubToken: ({ token }) => {
        set({ githubToken: token });
      },
      setRepoRegex: ({ regex }) => {
        set({ repoRegex: regex });
      },
      setExcludeFiles: ({ repoPattern, patterns }) => {
        set((state) => ({
          excludeFiles: {
            ...state.excludeFiles,
            [repoPattern]: patterns,
          },
        }));
      },
      removeExcludeFiles: ({ repoPattern }) => {
        set((state) => {
          const { [repoPattern]: _, ...rest } = state.excludeFiles;
          return { excludeFiles: rest };
        });
      },
      setTheme: ({ theme }) => {
        set({ theme });
      },
      setViewMode: ({ mode }) => {
        set({ viewMode: mode });
      },
      setLanguage: ({ language }) => {
        set({ language });
      },
      reset: () => {
        set(defaultSettings);
      },
    }),
    {
      name: 'github-pr-manager-settings',
      storage: {
        getItem: async (name) => {
          const value = await chrome.storage.local.get(name);
          return value[name] || null;
        },
        setItem: async (name, value) => {
          await chrome.storage.local.set({ [name]: value });
        },
        removeItem: async (name) => {
          await chrome.storage.local.remove(name);
        },
      },
    }
  )
);

