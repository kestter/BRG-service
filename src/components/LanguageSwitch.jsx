import { Link, useLocation } from 'react-router-dom';
import { localizePath, useLanguage } from '../hooks/useLanguage';
import './LanguageSwitch.css';

const languages = [
  { code: 'ka', label: 'KA', name: 'ქართული' },
  { code: 'en', label: 'EN', name: 'English' },
];

/** Switches language while staying on the same page and scroll position. */
export default function LanguageSwitch({ onSelect }) {
  const { language } = useLanguage();
  const { pathname } = useLocation();
  const basePath = pathname.replace(/^\/en(?=\/|$)/, '') || '/';

  return (
    <ul className="language-switch">
      {languages.map(({ code, label, name }) => (
        <li key={code}>
          <Link
            className="language-switch__link"
            to={localizePath(basePath, code)}
            preventScrollReset
            lang={code}
            hrefLang={code}
            aria-label={name}
            aria-current={code === language ? 'true' : undefined}
            onClick={onSelect}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
