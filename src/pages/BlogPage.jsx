import { Link } from 'react-router-dom';
import { posts } from '../content';
import { useLanguage } from '../hooks/useLanguage';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import Photo from '../components/Photo';
import PostDate from '../components/PostDate';
import './BlogPage.css';

export default function BlogPage() {
  const { t, language, localize } = useLanguage();
  usePageMeta(t.blog.title, t.blog.subtitle);

  return (
    <>
      <PageHeader title={t.blog.title} subtitle={t.blog.subtitle} />
      <section className="section">
        <div className="post-list container">
          {posts.map((post) => (
            <article key={post.slug} className="post-list__item">
              <Photo name={post.photo} sizes="(min-width: 64rem) 40vw, 90vw" />
              <div>
                <PostDate date={post.date} />
                <h2>
                  <Link to={localize(`/blog/${post.slug}`)}>{post.title[language]}</Link>
                </h2>
                <p>{post.summary[language]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
