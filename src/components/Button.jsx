import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import './Button.css';

/** Renders a localized link when `to` is given, otherwise a native button. */
export default function Button({ to, variant = 'primary', children, ...props }) {
  const { localize } = useLanguage();
  const className = `button button--${variant}`;

  return to ? (
    <Link className={className} to={localize(to)} {...props}>
      {children}
    </Link>
  ) : (
    <button className={className} {...props}>
      {children}
    </button>
  );
}
