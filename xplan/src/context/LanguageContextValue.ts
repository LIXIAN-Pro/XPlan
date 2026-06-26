import { createContext } from 'react';

export type Language = 'zh' | 'en' | 'ja' | 'ko';

export interface LanguageContextValue {
  language: Language;
  setLanguage: (l: Language) => void;
  t: (key: string) => string;
  ta: (key: string) => string[];
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: 'zh',
  setLanguage: () => {},
  t: () => '',
  ta: () => [],
});
