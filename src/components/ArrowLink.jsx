import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import Icon from './Icon';
import './ArrowLink.css';

export default function ArrowLink({ to, back = false, children }) {
  const { localize } = useLanguage();
  return (
    <Link className={`arrow-link ${back ? 'arrow-link--back' : ''}`} to={localize(to)}>
      {back && <Icon name="arrow-left" size={18} />}
      {children}
      {!back && <Icon name="arrow-right" size={18} />}
    </Link>
  );
}
