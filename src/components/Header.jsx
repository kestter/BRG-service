import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import LanguageSwitch from './LanguageSwitch';
import Logo from './Logo';
import './Header.css';

const links = [
  { key: 'home', to: '/' },
  { key: 'standard', to: '/standard' },
  { key: 'services', to: '/services' },
  { key: 'projects', to: '/projects' },
  { key: 'blog', to: '/blog' },
  { key: 'contact', to: '/contact' },
];

export default function Header() {
  const { t, localize } = useLanguage();
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isOverHero = pathname.replace(/\/$/, '') === localize('/').replace(/\/$/, '') && !isScrolled;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKeyDown = (event) => event.key === 'Escape' && setIsMenuOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`header ${isOverHero && !isMenuOpen ? 'header--transparent' : ''}`}>
      <div className="header__inner container">
        <Link className="header__logo" to={localize('/')} aria-label={t.brand} onClick={closeMenu}>
          <Logo />
        </Link>

        <button
          className="header__toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="site-menu"
          aria-label={isMenuOpen ? t.actions.close : t.nav.menu}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span />
          <span />
        </button>

        <div id="site-menu" className={`header__menu ${isMenuOpen ? 'header__menu--open' : ''}`}>
          <nav aria-label={t.nav.label}>
            <ul className="header__links">
              {links.map(({ key, to }) => (
                <li key={key}>
                  <NavLink className="header__link" to={localize(to)} end={key === 'home'} onClick={closeMenu}>
                    {t.nav[key]}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitch onSelect={closeMenu} />
        </div>
      </div>
    </header>
  );
}
