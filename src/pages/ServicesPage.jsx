import { useLanguage } from '../hooks/useLanguage';
import { usePageMeta } from '../hooks/usePageMeta';
import CallToAction from '../components/CallToAction';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import './ServicesPage.css';

export default function ServicesPage() {
  const { t } = useLanguage();
  usePageMeta(t.services.title, t.services.subtitle);

  return (
    <>
      <PageHeader title={t.services.title} subtitle={t.services.subtitle} />
      <div className="service-list container">
        {t.services.items.map(({ id, title, paragraphs }) => (
          <section key={id} id={id} className="service-list__item">
            <Icon name={id} size={40} />
            <h2>{title}</h2>
            <div className="service-list__text">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <CallToAction text={t.services.closing} actions={['standard', 'contact']} />
    </>
  );
}
