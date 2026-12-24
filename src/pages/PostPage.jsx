import { useParams } from 'react-router-dom';
import { posts } from '../content';
import { useLanguage } from '../hooks/useLanguage';
import { usePageMeta } from '../hooks/usePageMeta';
import ArrowLink from '../components/ArrowLink';
import CallToAction from '../components/CallToAction';
import PageHeader from '../components/PageHeader';
import Photo from '../components/Photo';
import PostDate from '../components/PostDate';
import NotFoundPage from './NotFoundPage';
import './PostPage.css';

export default function PostPage() {
  const { slug } = useParams();
  const post = posts.find((entry) => entry.slug === slug);
  return post ? <Article post={post} /> : <NotFoundPage />;
}

function Article({ post }) {
  const { t, language } = useLanguage();
  usePageMeta(post.title[language], post.summary[language]);

  return (
    <article>
      <PageHeader title={post.title[language]} subtitle={post.summary[language]}>
        <ArrowLink to="/blog" back>
          {t.actions.allArticles}
        </ArrowLink>
      </PageHeader>
      <div className="post container">
        <Photo name={post.photo} sizes="(min-width: 64rem) 40vw, 90vw" priority />
        <div className="post__body">
          <PostDate date={post.date} />
          {post.sections.map(({ heading, text }) => (
            <section key={heading.en}>
              <h2>{heading[language]}</h2>
              <p>{text[language]}</p>
            </section>
          ))}
        </div>
      </div>
      <CallToAction title={t.contact.prompt} text={t.contact.invitation} />
    </article>
  );
}
