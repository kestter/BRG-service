import { useLanguage } from '../hooks/useLanguage';
import { usePageMeta } from '../hooks/usePageMeta';
import ContactSection from '../components/ContactSection';
import PageHeader from '../components/PageHeader';

export default function ContactPage() {
  const { t } = useLanguage();
  usePageMeta(t.contact.title, `${t.contact.prompt} ${t.contact.invitation}`);

  return (
    <>
      <PageHeader title={t.contact.title} />
      <ContactSection />
    </>
  );
}
