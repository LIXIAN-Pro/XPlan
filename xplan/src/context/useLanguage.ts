import { useContext } from 'react';
import { LanguageContext, type Language } from './LanguageContextValue';

export type { Language };

export function useLanguage() {
  return useContext(LanguageContext);
}
