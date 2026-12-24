import { useLanguage } from '../../hooks/useLanguage';
import Photo from '../Photo';
import './About.css';

export default function About() {
  const { t } = useLanguage();
  const [lead, ...paragraphs] = t.home.about;

  return (
    <section className="section">
      <div className="about container">
        <div className="about__copy">
          <h2 className="section__title">{t.home.aboutTitle}</h2>
          <p className="about__lead">{lead}</p>
        </div>
        <Photo className="about__photo" name="about" sizes="(min-width: 60rem) 42vw, 90vw" />
        <div className="about__paragraphs">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
