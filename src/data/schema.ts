import { site } from './site';

export const breadcrumb = (name: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
    { '@type': 'ListItem', position: 2, name, item: `${site.url}${path}` },
  ],
});

export const webPage = (type: string, name: string, path: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': type,
  name,
  url: `${site.url}${path}`,
  description,
  about: { '@id': `${site.url}/#business` },
  isPartOf: { '@id': `${site.url}/#website` },
});
