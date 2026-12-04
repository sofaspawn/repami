import { basePath, canonical } from '../lib/site';

export function GET() {
  const body = 'User-agent: *\nAllow: /\nSitemap: ' + canonical(basePath('sitemap.xml')) + '\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
