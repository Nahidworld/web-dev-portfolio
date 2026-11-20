import { useCallback, useEffect, useState } from 'react';
import {
  applyTheme,
  getDocumentTheme,
  getStoredTheme,
  getSystemTheme,
  isTheme,
  storeTheme,
  THEME_STORAGE_KEY,
  type Theme,
} from '../lib/theme';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getDocumentTheme);

  const selectTheme = useCallback((nextTheme: Theme) => {
    setTheme(nextTheme);
    applyTheme(nextTheme);
    storeTheme(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    selectTheme(getDocumentTheme() === 'dark' ? 'light' : 'dark');
  }, [selectTheme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemChange = (event: MediaQueryListEvent) => {
      if (getStoredTheme() !== null) return;
      const nextTheme = event.matches ? 'dark' : 'light';
      setTheme(nextTheme);
      applyTheme(nextTheme);
    };

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      const nextTheme = isTheme(event.newValue)
        ? event.newValue
        : getSystemTheme((query) => window.matchMedia(query).matches);
      setTheme(nextTheme);
      applyTheme(nextTheme);
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return { theme, toggleTheme };
}
