/**
 * i18n utility functions for UseClevr
 */

function getCurrentLanguage(): string {
  if (typeof window === 'undefined') return 'en';

  const saved = localStorage.getItem('useclevr-lang');
  if (saved && supportedLanguageCodes.has(saved)) return saved;

  const urlLang = parseLangUrl();
  if (urlLang && supportedLanguageCodes.has(urlLang)) return urlLang;

  return detectBrowserLanguage();
}

function parseLangUrl(): string | null {
  if (typeof window === 'undefined') return null;

  const urlParams = new URLSearchParams(window.location.search);
  const lang = urlParams.get('lang');

  if (lang && supportedLanguageCodes.has(lang)) {
    return lang;
  }

  return null;
}

function detectBrowserLanguage(): string {
  if (typeof window === 'undefined') return 'en';

  const browserLang = navigator.language.split('-')[0];

  // Check direct match with supported languages
  if (supportedLanguageCodes.has(browserLang)) {
    return browserLang;
  }

  // Check if browser language is a prefix of any supported language
  for (const code of supportedLanguageCodes) {
    if (browserLang.startsWith(code)) {
      console.log(`Detected browser language ${browserLang}, falling back to ${code}`);
      return code;
    }
  }

  return 'en';
}

const supportedLanguageCodes = new Set([
  'en',
  'de',
  'nl',
  'fr',
  'es',
  'hu',
  'ro',
  'sv'
]);

const VALID_LANGUAGES = [
  'en', 'de', 'nl', 'fr', 'es', 'hu', 'ro', 'sv'
] as const;

type SupportedLanguage = typeof VALID_LANGUAGES[number];

function isValidLanguage(lang: string): lang is SupportedLanguage {
  return VALID_LANGUAGES.includes(lang as SupportedLanguage);
}

export function setLanguage(lang: string): void {
  if (!isValidLanguage(lang)) {
    console.warn(`Unsupported language: ${lang}, falling back to en`);
    lang = 'en';
  }

  if (typeof window === 'undefined') return;

  // Save to localStorage
  localStorage.setItem('useclevr-lang', lang);

  // Update HTML attributes
  document.documentElement.lang = lang;
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('data-lang', lang);
}

export function getAllLanguages(): Array<{ code: string; name: string; nativeName: string; dir: 'ltr' | 'rtl' }> {
  return [
    { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
    { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr' },
    { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', dir: 'ltr' },
    { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr' },
    { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr' },
    { code: 'hu', name: 'Hungarian', nativeName: 'Magyar', dir: 'ltr' },
    { code: 'ro', name: 'Romanian', nativeName: 'Română', dir: 'ltr' },
    { code: 'sv', name: 'Swedish', nativeName: 'Svenska', dir: 'ltr' }
  ];
}

export { isValidLanguage };
export { supportedLanguageCodes as LANGUAGE_CODES };
