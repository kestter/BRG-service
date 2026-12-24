import { createContext, use } from 'react';
import { dictionaries } from '../content';

export const LanguageContext = createContext('ka');

/** Georgian lives at the root of the site, English under /en. */
export function localizePath(path, language) {
  if (language === 'ka') return path;
  return path === '/' ? '/en' : `/en${path}`;
}

export function useLanguage() {
  const language = use(LanguageContext);
  return {
    language,
    t: dictionaries[language],
    localize: (path) => localizePath(path, language),
  };
}
