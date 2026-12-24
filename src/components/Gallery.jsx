import { useRef, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import Icon from './Icon';
import Photo from './Photo';
import './Gallery.css';

/** Photo and video grid with a native <dialog> lightbox. */
export default function Gallery({ items, title }) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const active = items[activeIndex];
  const describe = (item) => `${title}: ${t.projects.phases[item.phase]}`;

  const open = (index) => {
    setActiveIndex(index);
    dialogRef.current.showModal();
  };
  const step = (offset) => setActiveIndex((index) => (index + offset + items.length) % items.length);

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  };

  return (
    <>
      <ul className="gallery">
        {items.map((item, index) => (
          <li key={item.photo}>
            <button className="gallery__item" type="button" onClick={() => open(index)}>
              <span className="gallery__media">
                <Photo name={item.photo} alt={describe(item)} sizes="(min-width: 60rem) 30vw, 50vw" />
                {item.video && (
                  <span className="gallery__play">
                    <Icon name="play" size={22} />
                    <span className="visually-hidden">{t.projects.playVideo}</span>
                  </span>
                )}
              </span>
              <span className="gallery__caption" aria-hidden="true">
                {t.projects.phases[item.phase]}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={t.projects.gallery}
        onKeyDown={onKeyDown}
        onClose={() => setActiveIndex(null)}
        onClick={(event) => event.target === event.currentTarget && dialogRef.current.close()}
      >
        {active && (
          <>
            {active.video ? (
              <video key={active.video} className="lightbox__media" src={active.video} controls autoPlay muted playsInline />
            ) : (
              <Photo key={active.photo} className="lightbox__media" name={active.photo} alt={describe(active)} priority />
            )}
            <div className="lightbox__bar">
              <p>{t.projects.phases[active.phase]}</p>
              <div className="lightbox__controls">
                <button type="button" aria-label={t.actions.previous} onClick={() => step(-1)}>
                  <Icon name="arrow-left" size={22} />
                </button>
                <button type="button" aria-label={t.actions.next} onClick={() => step(1)}>
                  <Icon name="arrow-right" size={22} />
                </button>
                <button type="button" aria-label={t.actions.close} onClick={() => dialogRef.current.close()}>
                  <Icon name="close" size={22} />
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
