import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import Icon from './Icon';
import './ProcessWheel.css';

// Must match the media query in ProcessWheel.css.
const WHEEL_QUERY = '(min-width: 72rem) and (min-height: 40rem)';

const clamp = (value, max) => Math.min(Math.max(value, 0), max);

/**
 * The eight stages of the BRG Process.
 * Desktop: the section is taller than the screen and its content is sticky, so ordinary
 * scrolling turns the wheel. Mobile: a native swipeable row of slides.
 * In both cases the scroll position is the single source of truth for the active stage.
 */
export default function ProcessWheel() {
  const { t } = useLanguage();
  const { stages, title, subtitle, stagesLabel } = t.process;
  const lastIndex = stages.length - 1;
  const isWheel = useMediaQuery(WHEEL_QUERY);
  const sectionRef = useRef(null);
  const slidesRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const scroller = isWheel ? window : slidesRef.current;
    const updateActiveStage = () => {
      const section = sectionRef.current;
      const slides = slidesRef.current;
      const position = isWheel
        ? (-section.getBoundingClientRect().top / (section.offsetHeight - window.innerHeight)) * lastIndex
        : slides.scrollLeft / slides.clientWidth;
      setActiveIndex(clamp(Math.round(position), lastIndex));
    };
    updateActiveStage();
    scroller.addEventListener('scroll', updateActiveStage, { passive: true });
    return () => scroller.removeEventListener('scroll', updateActiveStage);
  }, [isWheel, lastIndex]);

  const goTo = (index) => {
    const target = clamp(index, lastIndex);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (isWheel) {
      const section = sectionRef.current;
      const start = section.getBoundingClientRect().top + window.scrollY;
      const distance = section.offsetHeight - window.innerHeight;
      window.scrollTo({ top: start + (distance * target) / lastIndex, behavior });
    } else {
      const slides = slidesRef.current;
      slides.scrollTo({ left: slides.clientWidth * target, behavior });
    }
  };

  const stateOf = (index) => {
    if (index === activeIndex) return 'active';
    return index < activeIndex ? 'visited' : 'upcoming';
  };

  return (
    <section ref={sectionRef} id="process" className="process">
      <div className="process__sticky container">
        <header className="process__header">
          <h2 className="process__title">{title}</h2>
          <p>{subtitle}</p>
        </header>

        <div className="wheel" style={{ '--active': activeIndex, '--count': stages.length }}>
          <ol className="wheel__ring">
            {stages.map((stage, index) => (
              <li key={stage.id} className="wheel__stage" data-state={stateOf(index)} style={{ '--index': index }}>
                <button
                  className="wheel__button"
                  type="button"
                  aria-current={index === activeIndex ? 'step' : undefined}
                  onClick={() => goTo(index)}
                >
                  {stage.title}
                </button>
                {index < lastIndex && (
                  <span className="wheel__arrow">
                    <Icon name="chevron" size={18} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="process__detail">
          <ol className="process__progress" aria-label={stagesLabel}>
            {stages.map((stage, index) => (
              <li key={stage.id}>
                <button
                  type="button"
                  data-state={stateOf(index)}
                  aria-label={stage.title}
                  aria-current={index === activeIndex ? 'step' : undefined}
                  onClick={() => goTo(index)}
                />
              </li>
            ))}
          </ol>

          <div ref={slidesRef} className="process__slides">
            {stages.map((stage, index) => (
              <article key={stage.id} className="process__slide" data-state={stateOf(index)}>
                <Icon name={stage.id} size={44} />
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </article>
            ))}
          </div>

          <div className="process__controls">
            <button type="button" disabled={activeIndex === 0} onClick={() => goTo(activeIndex - 1)}>
              <Icon name="arrow-left" />
              {t.actions.previous}
            </button>
            <button type="button" disabled={activeIndex === lastIndex} onClick={() => goTo(activeIndex + 1)}>
              {t.actions.next}
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
