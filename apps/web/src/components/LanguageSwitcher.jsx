import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '@/i18n/LanguageContext.jsx';
import { Globe, Check, ChevronDown } from 'lucide-react';

// Localised "Language" label for each supported locale.
const LANG_LABEL = {
  fr: 'Langue',
  en: 'Language',
  es: 'Idioma',
  it: 'Lingua',
  ar: 'اللغة',
  ru: 'Язык',
  zh: '语言',
  nl: 'Taal',
};

const LanguageSwitcher = ({ variant = 'header' }) => {
  const { lang, changeLanguage, languages } = useTranslation();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef(null);

  const current = languages.find((l) => l.code === lang) || languages[0];

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Hide the floating switcher while the mobile menu sheet is open to avoid overlap.
  useEffect(() => {
    if (variant !== 'floating') return;
    const handler = (e) => setMenuOpen(!!e.detail?.open);
    window.addEventListener('mobile-menu-toggle', handler);
    return () => window.removeEventListener('mobile-menu-toggle', handler);
  }, [variant]);

  const handleSelect = (code) => {
    changeLanguage(code);
    setOpen(false);
  };

  if (variant === 'header-mobile') {
    return (
      <div className="relative" ref={ref}>
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-1.5 px-2 py-2 text-sm font-medium rounded-lg transition-all duration-300 text-foreground hover:text-secondary hover:bg-secondary/10 touch-target"
          aria-label="Select language"
          aria-expanded={open}
        >
          <Globe className="h-5 w-5 text-secondary" />
          <span className="text-base leading-none">{current.flag}</span>
          <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-40 rounded-xl shadow-xl bg-white ring-1 ring-black ring-opacity-5 z-[60] overflow-hidden">
            <div className="py-1 max-h-[70vh] overflow-y-auto">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => handleSelect(l.code)}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors text-left ${
                    l.code === lang
                      ? 'text-secondary bg-secondary/5 font-semibold'
                      : 'text-gray-700 hover:bg-secondary/10 hover:text-secondary'
                  }`}
                >
                  <span className="text-base">{l.flag}</span>
                  <span className="flex-grow">{l.label}</span>
                  {l.code === lang && <Check className="w-4 h-4 shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'floating-desktop') {
    return (
      <div className="relative" ref={ref}>
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-full bg-white shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:shadow-xl text-foreground hover:text-secondary touch-target"
          aria-label="Select language"
          aria-expanded={open}
        >
          <Globe className="h-4 w-4 text-secondary" />
          <span className="text-base leading-none">{current.flag}</span>
          <span className="inline">{current.label}</span>
          <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-48 rounded-xl shadow-xl bg-white ring-1 ring-black ring-opacity-5 z-[60] overflow-hidden">
            <div className="py-1 max-h-[70vh] overflow-y-auto">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => handleSelect(l.code)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left ${
                    l.code === lang
                      ? 'text-secondary bg-secondary/5 font-semibold'
                      : 'text-gray-700 hover:bg-secondary/10 hover:text-secondary'
                  }`}
                >
                  <span className="text-lg">{l.flag}</span>
                  <span className="flex-grow">{l.label}</span>
                  {l.code === lang && <Check className="w-4 h-4 shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'floating') {
    if (menuOpen) return null;
    return (
      <div
        className="fixed top-2 right-20 lg:right-2 z-[60]"
        ref={ref}
      >
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-full bg-white shadow-lg ring-1 ring-black/5 transition-all duration-300 hover:shadow-xl text-foreground hover:text-secondary touch-target"
          aria-label="Select language"
          aria-expanded={open}
        >
          <Globe className="h-4 w-4 text-secondary" />
          <span className="text-base leading-none">{current.flag}</span>
          <span className="inline">{current.label}</span>
          <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-48 rounded-xl shadow-xl bg-white ring-1 ring-black ring-opacity-5 z-[60] overflow-hidden">
            <div className="py-1 max-h-[70vh] overflow-y-auto">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => handleSelect(l.code)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left ${
                    l.code === lang
                      ? 'text-secondary bg-secondary/5 font-semibold'
                      : 'text-gray-700 hover:bg-secondary/10 hover:text-secondary'
                  }`}
                >
                  <span className="text-lg">{l.flag}</span>
                  <span className="flex-grow">{l.label}</span>
                  {l.code === lang && <Check className="w-4 h-4 shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'mobile') {
    return (
      <div className="pt-6 border-t border-border">
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          {LANG_LABEL[lang] || 'Language'}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => handleSelect(l.code)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors touch-target ${
                l.code === lang
                  ? 'bg-secondary text-white'
                  : 'bg-muted/50 text-foreground hover:bg-secondary/10 hover:text-secondary'
              }`}
            >
              <span className="text-base">{l.flag}</span>
              <span className="truncate">{l.label}</span>
              {l.code === lang && <Check className="w-4 h-4 ml-auto shrink-0" />}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 text-foreground hover:text-secondary hover:bg-secondary/10 touch-target"
        aria-label="Select language"
        aria-expanded={open}
      >
        <Globe className="h-4 w-4" />
        <span className="hidden sm:inline">{current.flag}</span>
        <span className="hidden md:inline">{current.code.toUpperCase()}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl shadow-xl bg-white ring-1 ring-black ring-opacity-5 z-[60] overflow-hidden">
          <div className="py-1 max-h-[70vh] overflow-y-auto">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => handleSelect(l.code)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left ${
                  l.code === lang
                    ? 'text-secondary bg-secondary/5 font-semibold'
                    : 'text-gray-700 hover:bg-secondary/10 hover:text-secondary'
                }`}
              >
                <span className="text-lg">{l.flag}</span>
                <span className="flex-grow">{l.label}</span>
                {l.code === lang && <Check className="w-4 h-4 shrink-0" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
