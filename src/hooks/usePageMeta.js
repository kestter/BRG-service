import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { site } from '../config/site';
import { localizePath, useLanguage } from './useLanguage';

function setHeadTag(tag, key, attributes) {
  const [name, value] = key;
  let element = document.head.querySelector(`${tag}[${name}="${value}"]`);
  if (!element) {
    element = document.createElement(tag);
    element.setAttribute(name, value);
    document.head.append(element);
  }
  Object.entries(attributes).forEach(([attribute, content]) => element.setAttribute(attribute, content));
}

/** Keeps the title, description, Open Graph and language alternates in step with the page. */
export function usePageMeta(title, description) {
  const { language, t } = useLanguage();
  const { pathname } = useLocation();
  const fullTitle = `${title} | ${t.brand}`;

  useEffect(() => {
    const basePath = pathname.replace(/^\/en(?=\/|$)/, '').replace(/\/$/, '') || '/';
    const urlFor = (code) => site.url + localizePath(basePath, code);

    document.title = fullTitle;
    setHeadTag('meta', ['name', 'description'], { content: description });
    setHeadTag('meta', ['property', 'og:title'], { content: fullTitle });
    setHeadTag('meta', ['property', 'og:description'], { content: description });
    setHeadTag('meta', ['property', 'og:url'], { content: urlFor(language) });
    setHeadTag('meta', ['property', 'og:locale'], { content: language === 'ka' ? 'ka_GE' : 'en_US' });
    setHeadTag('link', ['rel', 'canonical'], { href: urlFor(language) });
    ['ka', 'en'].forEach((code) =>
      setHeadTag('link', ['hreflang', code], { rel: 'alternate', href: urlFor(code) }),
    );
  }, [fullTitle, description, language, pathname]);
}
