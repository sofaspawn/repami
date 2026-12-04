import { getArticles, getProjects } from '../lib/content';
import { articlePath, basePath, canonical, projectPath, staticPages } from '../lib/site';

const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

export async function GET() {
  const [projects, articles] = await Promise.all([getProjects(), getArticles()]);
  const paths: { path: string; modified?: Date }[] = [
    ...staticPages.map(path => ({ path: basePath(path) })),
    ...projects.map(({ id }) => ({ path: projectPath(id) })),
    ...articles.map(({ id, data }) => ({ path: articlePath(id), modified: data.updated ?? data.published })),
  ];
  const entries = paths.map(({ path, modified }) => {
    const lastmod = modified ? '<lastmod>' + modified.toISOString() + '</lastmod>' : '';
    return '<url><loc>' + escapeXml(canonical(path)) + '</loc>' + lastmod + '</url>';
  });
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join('\n') + '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
