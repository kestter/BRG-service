/**
 * Runs after `vite build`:
 * - writes an index.html for every route, so direct links work on any static host;
 * - generates sitemap.xml with both languages.
 */
import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { site } from '../src/config/site.js';

const slugsIn = (folder) =>
  readdirSync(`src/content/${folder}`).map((file) => `/${folder === 'posts' ? 'blog' : folder}/${file.replace('.json', '')}`);

const paths = ['', '/standard', '/services', '/projects', '/blog', '/contact', ...slugsIn('projects'), ...slugsIn('posts')];
const routes = paths.flatMap((path) => [path, `/en${path}`]);

for (const route of routes.filter(Boolean)) {
  mkdirSync(`dist${route}`, { recursive: true });
  copyFileSync('dist/index.html', `dist${route}/index.html`);
}
copyFileSync('dist/index.html', 'dist/404.html');

const urls = routes.map((route) => `  <url><loc>${site.url}${route || '/'}</loc></url>`).join('\n');
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log(`Prepared ${routes.length} routes and sitemap.xml`);
