import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { notFoundMeta, routeMeta, type RouteMeta } from './src/routeMeta.ts';

const root = dirname(fileURLToPath(import.meta.url));

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const renderHead = (route: RouteMeta) => {
  const tags = [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:type" content="${route.type ?? 'website'}" />`,
  ];
  if (route.image) tags.push(`<meta property="og:image" content="${escapeHtml(route.image)}" />`);
  if (route.noindex) tags.push('<meta name="robots" content="noindex" />');
  return tags.join('\n    ');
};

// one html file per route so github pages serves deep links with the right meta tags
const staticRoutes = (): Plugin => {
  let outDir = 'dist';
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      const write = (fileName: string, route: RouteMeta) => {
        const file = resolve(outDir, fileName);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, template.replace(/<title>.*<\/title>/, renderHead(route)));
      };
      for (const route of routeMeta) {
        write(route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`, route);
      }
      write('404.html', notFoundMeta);
    },
  };
};

export default defineConfig({
  plugins: [react(), staticRoutes()],
  resolve: {
    alias: { '@': resolve(root, 'src') },
  },
});
