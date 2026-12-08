"use client";

import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/lib/i18n/language-context';
import { getAllLanguages } from '@/lib/i18n/util';
import { Languages, ChevronDown } from 'lucide-react';

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const languages = getAllLanguages();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle click on option
  const handleSelect = (newLang: string) => {
    // Type assertion for validation
    const validLang = newLang as any;
    if (language !== validLang) {
      // Update URL without reloading
      const url = new URL(window.location.href);
      const currentLang = new URLSearchParams(window.location.search).get('lang');
      if (currentLang !== newLang) {
        url.searchParams.set('lang', newLang);
        window.location.href = url.toString();
      } else {
        setLanguage(validLang);
      }
    }
    setIsOpen(false);
  };

  const currentLangInfo = languages.find(l => l.code === language) || languages[0];

  return (
    <div ref={dropdownRef} className="relative inline-block">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="Select language"
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background with-border border-border text-sm font-semibold transition-all hover:bg-accent"
      >
        <Languages className="w-4 h-4" />
        <span>{currentLangInfo.nativeName}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-48 py-1 z-50 max-h-96 overflow-y-auto">
          {languages.map(({ code, name, nativeName }) => (
            <button
              key={code}
              onClick={() => handleSelect(code)}
              aria-label={name}
              className={`w-full px-3 py-2 text-left text-sm font-medium transition-colors ${
                language === code
                  ? 'bg-accent text-foreground'
                  : 'hover:bg-accent hover:text-foreground'
              }`}
            >
              {nativeName}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
