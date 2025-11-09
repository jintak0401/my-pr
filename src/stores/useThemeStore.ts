import { create } from 'zustand';

type ActualTheme = 'light' | 'dark';

interface ThemeStore {
  actualTheme: ActualTheme;
  setActualTheme: ({ theme }: { theme: ActualTheme }) => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  actualTheme: 'light',
  setActualTheme: ({ theme }) => {
    set({ actualTheme: theme });
  },
}));

