import { useLanguage } from '../hooks/useLanguage';
import { usePageMeta } from '../hooks/usePageMeta';
import CallToAction from '../components/CallToAction';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import ProcessWheel from '../components/ProcessWheel';
import './StandardPage.css';

export default function StandardPage() {
  const { t } = useLanguage();
  usePageMeta(t.standard.title, t.standard.subtitle);

  return (
    <>
      <PageHeader title={t.standard.title} subtitle={t.standard.subtitle} />
      <section className="section">
        <ul className="standard-grid container">
          {t.standard.items.map(({ id, title, text }) => (
            <li key={id} className="standard-grid__item">
              <Icon name={id} size={36} />
              <h2>{title}</h2>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>
      <ProcessWheel />
      <CallToAction title={t.contact.prompt} text={t.contact.invitation} actions={['services', 'contact']} />
    </>
  );
}
