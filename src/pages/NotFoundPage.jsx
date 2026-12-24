import { useLanguage } from '../hooks/useLanguage';
import { usePageMeta } from '../hooks/usePageMeta';
import ArrowLink from '../components/ArrowLink';
import PageHeader from '../components/PageHeader';

export default function NotFoundPage() {
  const { t } = useLanguage();
  usePageMeta(t.notFound.title, t.notFound.text);

  return (
    <PageHeader title={t.notFound.title} subtitle={t.notFound.text}>
      <ArrowLink to="/" back>
        {t.actions.backHome}
      </ArrowLink>
    </PageHeader>
  );
}
