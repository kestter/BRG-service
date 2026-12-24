import { useLanguage } from '../../hooks/useLanguage';
import Button from '../Button';
import Icon from '../Icon';
import Photo from '../Photo';
import './StandardHighlights.css';

const highlightIds = ['manager', 'estimate', 'media', 'warranty'];

/** The company's main strengths: a selection from the nine BRG Standards. */
export default function StandardHighlights() {
  const { t } = useLanguage();
  const highlights = t.standard.items.filter(({ id }) => highlightIds.includes(id));

  return (
    <section className="highlights section--dark">
      <Photo className="highlights__photo" name="standard" sizes="(min-width: 60rem) 40vw, 100vw" />
      <div className="highlights__content">
        <h2 className="section__title">{t.standard.title}</h2>
        <p className="highlights__subtitle">{t.standard.subtitle}</p>
        <ul className="highlights__list">
          {highlights.map(({ id, title, text }) => (
            <li key={id}>
              <Icon name={id} size={32} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <Button to="/standard">{t.actions.standard}</Button>
      </div>
    </section>
  );
}
