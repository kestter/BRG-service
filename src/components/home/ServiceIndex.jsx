import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import ArrowLink from '../ArrowLink';
import Photo from '../Photo';
import './ServiceIndex.css';

/** List of services; on wide screens the photo beside it follows the hovered or focused row. */
export default function ServiceIndex() {
  const { t, localize } = useLanguage();
  const { title, items } = t.services;
  const [activeId, setActiveId] = useState(items[0].id);

  return (
    <section className="section section--stone">
      <div className="container">
        <header className="section__header">
          <h2 className="section__title">{title}</h2>
          <ArrowLink to="/services">{t.actions.services}</ArrowLink>
        </header>
        <ul className="service-index">
          {items.map((service) => (
            <li key={service.id} className={service.id === activeId ? 'service-index__item--active' : ''}>
              <Link
                className="service-index__link"
                to={localize(`/services#${service.id}`)}
                onMouseEnter={() => setActiveId(service.id)}
                onFocus={() => setActiveId(service.id)}
              >
                {service.title}
              </Link>
              <div className="service-index__photo">
                <Photo name={`service-${service.id}`} sizes="(min-width: 60rem) 40vw, 6rem" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
