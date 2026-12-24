import { useLanguage } from '../hooks/useLanguage';
import { usePageMeta } from '../hooks/usePageMeta';
import ArrowLink from '../components/ArrowLink';
import ContactSection from '../components/ContactSection';
import ProjectGrid from '../components/ProjectGrid';
import About from '../components/home/About';
import Hero from '../components/home/Hero';
import ServiceIndex from '../components/home/ServiceIndex';
import StandardHighlights from '../components/home/StandardHighlights';

export default function HomePage() {
  const { t } = useLanguage();
  usePageMeta(t.home.headline.replace(/\.$/, ''), t.home.text);

  return (
    <>
      <Hero />
      <About />
      <ServiceIndex />
      <StandardHighlights />
      <section className="section">
        <div className="container">
          <header className="section__header">
            <h2 className="section__title">{t.projects.title}</h2>
            <ArrowLink to="/projects">{t.actions.allProjects}</ArrowLink>
          </header>
          <ProjectGrid />
        </div>
      </section>
      <ContactSection />
    </>
  );
}
