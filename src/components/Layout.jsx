import { useEffect } from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import { LanguageContext } from '../hooks/useLanguage';
import { dictionaries } from '../content';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import './Layout.css';

export default function Layout({ language }) {
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext value={language}>
      <a className="skip-link" href="#main">
        {dictionaries[language].actions.skipToContent}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollRestoration />
    </LanguageContext>
  );
}
