import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Language = 'zh' | 'en' | 'ja' | 'ko';

interface LanguageContextValue {
  language: Language;
  setLanguage: (l: Language) => void;
  t: (key: string) => string;
  ta: (key: string) => string[];
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'zh',
  setLanguage: () => {},
  t: () => '',
  ta: () => [],
});

const translations: Record<Language, Record<string, unknown>> = { zh: {}, en: {}, ja: {}, ko: {} };

import zh from '../i18n/zh.json';
import en from '../i18n/en.json';
import ja from '../i18n/ja.json';
import ko from '../i18n/ko.json';

translations.zh = zh as unknown as Record<string, unknown>;
translations.en = en as unknown as Record<string, unknown>;
translations.ja = ja as unknown as Record<string, unknown>;
translations.ko = ko as unknown as Record<string, unknown>;

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('xplan_language');
      if (stored && ['zh', 'en', 'ja', 'ko'].includes(stored)) return stored as Language;
    } catch {}
    return 'zh';
  });

  useEffect(() => {
    localStorage.setItem('xplan_language', language);
    document.documentElement.setAttribute('lang', language === 'zh' ? 'zh-CN' : language === 'ja' ? 'ja-JP' : language === 'ko' ? 'ko-KR' : 'en-US');
  }, [language]);

  const setLanguage = (l: Language) => {
    setLanguageState(l);
  };

  const resolve = (key: string): unknown => {
    const keys = key.split('.');
    let value: unknown = translations[language];
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = (value as Record<string, unknown>)[k];
      } else {
        // Fallback to English
        let fallback: unknown = translations['en'];
        for (const fk of keys) {
          if (fallback && typeof fallback === 'object' && fk in fallback) {
            fallback = (fallback as Record<string, unknown>)[fk];
          } else {
            return undefined;
          }
        }
        return fallback;
      }
    }
    return value;
  };

  const t = (key: string): string => {
    const val = resolve(key);
    return typeof val === 'string' ? val : key;
  };

  const ta = (key: string): string[] => {
    const val = resolve(key);
    return Array.isArray(val) ? val as string[] : [];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, ta }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
