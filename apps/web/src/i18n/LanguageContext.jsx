import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations, LANGUAGES, DEFAULT_LANGUAGE } from '@/i18n/translations.js';

const LanguageContext = createContext(null);

const STORAGE_KEY = 'ctvtp_lang';

// Resolve a dot-notation key path against the translation object.
const resolveKey = (obj, key) => {
  const parts = key.split('.');
  let cur = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== 'object') return undefined;
    cur = cur[p];
  }
  return cur;
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && translations[saved]) return saved;
    } catch (_) {}
    return DEFAULT_LANGUAGE;
  });

  // Apply <html lang> and dir attributes whenever the language changes.
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }, [lang]);

  const t = useCallback(
    (key, fallback) => {
      const value = resolveKey(translations[lang], key);
      if (value !== undefined && value !== null) return value;
      // Fall back to default language, then to the provided fallback / key.
      const def = resolveKey(translations[DEFAULT_LANGUAGE], key);
      if (def !== undefined && def !== null) return def;
      return fallback !== undefined ? fallback : key;
    },
    [lang],
  );

  const changeLanguage = useCallback((code) => {
    if (translations[code]) setLang(code);
  }, []);

  const value = {
    lang,
    changeLanguage,
    languages: LANGUAGES,
    t,
    isRTL: lang === 'ar',
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useTranslation = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return ctx;
};

export default LanguageContext;
