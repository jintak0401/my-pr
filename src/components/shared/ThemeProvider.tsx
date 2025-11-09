import { useEffect, type ReactNode } from 'react';
import { useSettingsStore } from '@/stores/useSettingsStore';
import { useThemeStore } from '@/stores/useThemeStore';

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = useSettingsStore((state) => state.theme);
  const setActualTheme = useThemeStore((state) => state.setActualTheme);

  useEffect(() => {
    function updateTheme() {
      const root = window.document.documentElement;
      root.classList.remove('light', 'dark');

      let actualTheme: 'light' | 'dark' = 'light';

      if (theme === 'system') {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
        actualTheme = systemTheme;
      } else {
        actualTheme = theme;
      }

      root.classList.add(actualTheme);
      setActualTheme({ theme: actualTheme });
    }

    updateTheme();

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => {
        updateTheme();
      };
      mediaQuery.addEventListener('change', handleChange);
      return () => {
        mediaQuery.removeEventListener('change', handleChange);
      };
    }
  }, [theme, setActualTheme]);

  return <>{children}</>;
}

