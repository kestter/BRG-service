import { useLanguage } from '../hooks/useLanguage';
import Button from './Button';
import './CallToAction.css';

const destinations = { contact: '/contact', services: '/services', standard: '/standard' };

/** Closing band. `actions` lists keys of `destinations`; the first one is primary. */
export default function CallToAction({ title, text, actions = ['contact'] }) {
  const { t } = useLanguage();
  return (
    <section className="call-to-action section--stone">
      <div className="call-to-action__inner container">
        <div className="call-to-action__copy">
          {title && <h2 className="call-to-action__title">{title}</h2>}
          <p className="call-to-action__text">{text}</p>
        </div>
        <div className="call-to-action__buttons">
          {actions.map((action, index) => (
            <Button key={action} to={destinations[action]} variant={index === 0 ? 'primary' : 'secondary'}>
              {t.actions[action]}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
