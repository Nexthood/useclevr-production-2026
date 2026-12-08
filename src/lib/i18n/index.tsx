"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getAllLanguages } from './util';

interface LanguageConfig {
  code: string;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  metadata: {
    database: boolean;
    migrationNeeded: boolean;
  };
}

interface TranslationContextType {
  lang: string;
  setLanguage: (lang: string) => void;
  getAllLanguages: () => LanguageConfig[];
  t: (key: string, fallback?: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const SUPPORTED_LANGUAGES: Record<string, LanguageConfig> = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    dir: 'ltr',
    metadata: {
      database: true,
      migrationNeeded: true
    }
  },
  de: {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    dir: 'ltr',
    metadata: {
      database: true,
      migrationNeeded: true
    }
  },
  nl: {
    code: 'nl',
    name: 'Dutch',
    nativeName: 'Nederlands',
    dir: 'ltr',
    metadata: {
      database: true,
      migrationNeeded: true
    }
  },
  fr: {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    dir: 'ltr',
    metadata: {
      database: true,
      migrationNeeded: true
    }
  },
  es: {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    dir: 'ltr',
    metadata: {
      database: true,
      migrationNeeded: true
    }
  },
  hu: {
    code: 'hu',
    name: 'Hungarian',
    nativeName: 'Magyar',
    dir: 'ltr',
    metadata: {
      database: true,
      migrationNeeded: true
    }
  },
  ro: {
    code: 'ro',
    name: 'Romanian',
    nativeName: 'Română',
    dir: 'ltr',
    metadata: {
      database: true,
      migrationNeeded: true
    }
  },
  sv: {
    code: 'sv',
    name: 'Swedish',
    nativeName: 'Svenska',
    dir: 'ltr',
    metadata: {
      database: true,
      migrationNeeded: true
    }
  }
};

const INITIAL_LANG = 'en';

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState(INITIAL_LANG);
  const [dir, setDir] = useState<'ltr' | 'rtl'>('ltr');
  const [error, setError] = useState<string | undefined>(undefined);
  const [dictionary, setDictionary] = useState<Record<string, any>>({});

  const getAllLanguages = () => Object.values(SUPPORTED_LANGUAGES);

  const t = (key: string, fallback: string = 'En'): string => {
    if (!dictionary[key]) {
      console.warn(`Missing translation for key: ${key}`);
      return key.replace(/[-_]/g, ' ');
    }
    return dictionary[key] || fallback;
  };

  const loadDictionary = async () => {
    try {
      const dictPath = `/src/lib/i18n/dictionaries/${lang}.json`;
      const response = await fetch(dictPath);
      if (!response.ok) {
        throw new Error(`Failed to load dictionary for ${lang}`);
      }
      const dict = await response.json();
      setDictionary(dict);
      setError(undefined);
    } catch (e) {
      console.error('Error loading dictionary:', e);
      setError(`Failed to load translations for ${lang}`);
      // Use fallback dictionary
      setDictionary({});
    }
  };

  const setLanguage = (newLang: string) => {
    if (!SUPPORTED_LANGUAGES[newLang]) {
      console.warn(`Unsupported language: ${newLang}, falling back to ${INITIAL_LANG}`);
      newLang = INITIAL_LANG;
    }

    // Save to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('useclevr-lang', newLang);
    }

    // Set new state
    setLangState(newLang);
    setDir(SUPPORTED_LANGUAGES[newLang].dir);

    // Update HTML attributes
    if (typeof document !== 'undefined') {
      document.documentElement.lang = newLang;
      document.documentElement.setAttribute('lang', newLang);
      document.documentElement.setAttribute('data-lang', newLang);
    }

    // Relo dictionary
    loadDictionary();
  };

  // Initialize on mount
  useEffect(() => {
    const init = () => {
      const browserLang = navigator.language.split('-')[0];
      let selectedLang = INITIAL_LANG;

      // Check URL param
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const urlLang = urlParams.get('lang');
        if (urlLang && SUPPORTED_LANGUAGES[urlLang as keyof typeof SUPPORTED_LANGUAGES]) {
          selectedLang = urlLang;
        } else {
          const savedLang = localStorage.getItem('useclevr-lang');
          if (savedLang && SUPPORTED_LANGUAGES[savedLang as keyof typeof SUPPORTED_LANGUAGES]) {
            selectedLang = savedLang;
          } else if (SUPPORTED_LANGUAGES[browserLang as keyof typeof SUPPORTED_LANGUAGES]) {
            selectedLang = browserLang;
          }
        }
      }

      setLanguage(selectedLang);
    };

    init();
  }, []);

  const contextValue: TranslationContextType = {
    lang,
    setLanguage,
    getAllLanguages,
    t,
  };

  return (
    <TranslationContext.Provider value={contextValue}>
      {children}
    </TranslationContext.Provider>
  );
}

