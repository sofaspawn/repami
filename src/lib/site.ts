export const name = 'Hardik Yadav';
export const profiles = {
  GitHub: 'https://github.com/sofaspawn',
  'X / Twitter': 'https://x.com/sofaspawn',
  LinkedIn: 'https://www.linkedin.com/in/hardik-492338317/',
};
export const email = 'mailto:h.m1nus.work@gmail.com';
export const basePath = (path = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
export const canonical = (path: string) => new URL(path, import.meta.env.SITE).href;
export const personId = () => canonical(basePath()) + '#hardik-yadav';
export const projectPath = (id: string) => basePath('projects/' + id + '/');
export const articlePath = (id: string) => basePath('writing/' + id + '/');
export const staticPages = ['', 'projects/', 'writing/'];
