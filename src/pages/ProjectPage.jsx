import { useParams } from 'react-router-dom';
import { projects } from '../content';
import { useLanguage } from '../hooks/useLanguage';
import { usePageMeta } from '../hooks/usePageMeta';
import ArrowLink from '../components/ArrowLink';
import CallToAction from '../components/CallToAction';
import Gallery from '../components/Gallery';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import Photo from '../components/Photo';
import NotFoundPage from './NotFoundPage';
import './ProjectPage.css';

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((entry) => entry.slug === slug);
  return project ? <ProjectDetails project={project} /> : <NotFoundPage />;
}

function ProjectDetails({ project }) {
  const { t, language } = useLanguage();
  const title = project.title[language];
  const description = project.description[language];
  usePageMeta(title, description);

  const facts = [
    { icon: 'location', label: t.projects.location, value: project.location[language] },
    { icon: 'area', label: t.projects.area, value: `${project.area ?? '—'} ${t.projects.areaUnit}` },
    { icon: 'status', label: t.projects.status, value: t.projects.statuses[project.status] },
  ];

  return (
    <article>
      <PageHeader title={title}>
        <ArrowLink to="/projects" back>
          {t.actions.allProjects}
        </ArrowLink>
      </PageHeader>

      <div className="project__cover">
        <div className="container">
          <Photo name={project.photo} alt={title} sizes="(min-width: 94rem) 84rem, 90vw" priority />
        </div>
      </div>

      <div className="container">
        <dl className="project__facts">
          {facts.map(({ icon, label, value }) => (
            <div key={icon}>
              <Icon name={icon} size={22} />
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="project__body">
          <section>
            <h2>{t.projects.about}</h2>
            <p className="project__description">{description}</p>
          </section>
          <section>
            <h2>{t.projects.works[project.status]}</h2>
            <ul className="project__works">
              {project.works[language].map((work) => (
                <li key={work}>
                  <Icon name="check" size={18} />
                  {work}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="project__gallery">
          <h2>{t.projects.gallery}</h2>
          <Gallery items={project.gallery} title={title} />
        </section>
      </div>

      <CallToAction title={t.contact.prompt} text={t.contact.invitation} />
    </article>
  );
}
