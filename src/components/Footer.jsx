import { site } from '../config/site';
import { useLanguage } from '../hooks/useLanguage';
import Logo from './Logo';
import SocialLinks from './SocialLinks';
import './Footer.css';

export default function Footer() {
  const { t, language } = useLanguage();
  const address = site.address[language];

  return (
    <footer className="footer section--dark">
      <div className="footer__inner container">
        <Logo className="footer__logo" />
        <address className="footer__contact">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {site.phone && <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>}
          {address && <span>{address}</span>}
        </address>
        <SocialLinks />
        <p className="footer__copyright">
          © {new Date().getFullYear()} {t.brand}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
