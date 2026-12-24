import { useLanguage } from '../hooks/useLanguage';
import { usePageMeta } from '../hooks/usePageMeta';
import CallToAction from '../components/CallToAction';
import PageHeader from '../components/PageHeader';
import ProjectGrid from '../components/ProjectGrid';

export default function ProjectsPage() {
  const { t } = useLanguage();
  usePageMeta(t.projects.title, t.projects.subtitle);

  return (
    <>
      <PageHeader title={t.projects.title} subtitle={t.projects.subtitle} />
      <section className="section">
        <div className="container">
          <h2 className="visually-hidden">{t.actions.allProjects}</h2>
          <ProjectGrid />
        </div>
      </section>
      <CallToAction title={t.contact.prompt} text={t.contact.invitation} />
    </>
  );
}
