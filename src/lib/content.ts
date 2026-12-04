import { getCollection } from 'astro:content';

export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getArticles() {
  const now = new Date();
  const articles = await getCollection('writing', ({ data }) =>
    !data.draft && Boolean(data.published && data.published <= now),
  );
  return articles.sort((a, b) => b.data.published!.getTime() - a.data.published!.getTime());
}

export const formatDate = (date: Date) => new Intl.DateTimeFormat('en', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
}).format(date);
