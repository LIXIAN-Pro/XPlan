import { createContext } from 'react';
import type { ThemeColor } from '../types';

interface ThemeContextValue {
  theme: ThemeColor;
  setTheme: (t: ThemeColor) => void;
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme: 'hermes',
  setTheme: () => {},
});
