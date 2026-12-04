import { basePath, canonical, name, personId } from './site';

export const author = () => ({
  '@type': 'Person',
  '@id': personId(),
  name,
  url: canonical(basePath()),
});

export function breadcrumbs(...items: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', basePath()], ...items].map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: canonical(path),
    })),
  };
}
