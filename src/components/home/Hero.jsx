import { useLanguage } from '../../hooks/useLanguage';
import Button from '../Button';
import Photo from '../Photo';
import './Hero.css';

// Left to right: the plan, the build, the finished result.
const collage = ['hero-plan', 'hero-build', 'hero-result'];

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="hero section--dark">
      <div className="hero__collage" aria-hidden="true">
        {collage.map((name) => (
          <Photo key={name} name={name} sizes="(min-width: 48rem) 50vw, 100vw" priority />
        ))}
      </div>
      <div className="hero__content container">
        <h1 className="hero__headline">{t.home.headline}</h1>
        <p className="hero__text">{t.home.text}</p>
        <div className="hero__buttons">
          <Button to="/contact">{t.actions.contact}</Button>
          <Button to="/services" variant="secondary">
            {t.actions.services}
          </Button>
          <Button to="/standard" variant="secondary">
            {t.actions.standard}
          </Button>
        </div>
      </div>
    </section>
  );
}
