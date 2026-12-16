// also imported by vite.config.ts so imports need relative paths with .ts extensions
import articleData from './utils/articleData.ts';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
}

const pages: RouteMeta[] = [
  { path: '/', title: 'Owen Elliott', description: 'Personal website for Owen Elliott' },
  { path: '/articles', title: 'Articles', description: "Owen Elliott's articles" },
  { path: '/papers', title: 'Papers', description: 'Papers authored by Owen Elliott' },
  { path: '/about', title: 'About', description: 'About Owen', noindex: true },
  {
    path: '/links',
    title: 'Links',
    description: "Links for Owen's related accounts",
    noindex: true,
  },
  { path: '/music', title: 'Music', description: "Owen's musical endeavours", noindex: true },
  {
    path: '/chat',
    title: 'Chat',
    description: 'Peer-to-peer chat interface with WebRTC',
    noindex: true,
  },
  {
    path: '/swatchthis',
    title: 'swatchthis demo',
    description: 'Demo of swatchthis color extraction library',
    noindex: true,
  },
];

const articles: RouteMeta[] = Array.from(articleData.values()).map((article) => ({
  path: `/${article.route}`,
  title: article.title,
  description: article.summary,
  image: article.displayImageURL,
  type: 'article',
}));

export const routeMeta: RouteMeta[] = [...pages, ...articles];

export const notFoundMeta: RouteMeta = {
  path: '/404',
  title: 'Not found',
  description: 'This page does not exist',
  noindex: true,
};

export const findRouteMeta = (pathname: string): RouteMeta => {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return routeMeta.find((route) => route.path === path) ?? notFoundMeta;
};
