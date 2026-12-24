import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import Icon from './Icon';
import Photo from './Photo';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  const { t, language, localize } = useLanguage();
  const title = project.title[language];

  return (
    <article className="project-card">
      <div className="project-card__media">
        <Photo name={project.photo} alt={title} sizes="(min-width: 60rem) 30vw, 90vw" />
      </div>
      <p className="project-card__status">{t.projects.statuses[project.status]}</p>
      <h3 className="project-card__title">
        <Link to={localize(`/projects/${project.slug}`)}>{title}</Link>
      </h3>
      <dl className="project-card__facts">
        <div>
          <dt>{t.projects.location}</dt>
          <dd>{project.location[language]}</dd>
        </div>
        <div>
          <dt>{t.projects.area}</dt>
          <dd>
            {project.area ?? '—'} {t.projects.areaUnit}
          </dd>
        </div>
      </dl>
      <p className="project-card__action" aria-hidden="true">
        {t.actions.viewProject}
        <Icon name="arrow-right" size={18} />
      </p>
    </article>
  );
}
