import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { ThemeColor } from '../types';
import { getAppData, saveAppData } from '../utils/storage';

interface ThemeContextValue {
  theme: ThemeColor;
  setTheme: (t: ThemeColor) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'hermes',
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeColor>(() => {
    return getAppData().themeColor;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const setTheme = (t: ThemeColor) => {
    setThemeState(t);
    const data = getAppData();
    data.themeColor = t;
    saveAppData(data);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
