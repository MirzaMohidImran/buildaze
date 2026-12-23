import fs from 'node:fs';
import path from 'node:path';

// Builds the sitemap from every page.jsx under /app, so new pages are listed automatically.
const SITE = 'https://www.buildaze.com';
// Template demo pages that should not be indexed.
const EXCLUDE = new Set(['/home-1', '/home-2', '/home-3', '/home-4', '/home-5', '/home-6', '/home-7', '/home-8', '/home-10', '/landing', '/coming-soon', '/post', '/project', '/about-me']);

function walk(dir, base = '') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) {
      if (e.name === 'page.jsx' || e.name === 'page.js') out.push(base || '/');
      continue;
    }
    if (e.name.startsWith('_') || e.name.startsWith('(') || e.name.startsWith('[')) continue;
    out.push(...walk(path.join(dir, e.name), `${base}/${e.name}`));
  }
  return out;
}

export default function sitemap() {
  const routes = walk(path.join(process.cwd(), 'app')).filter((r) => !EXCLUDE.has(r)).sort();
  const now = new Date();
  return routes.map((r) => {
    const depth = r === '/' ? 0 : r.split('/').length - 1;
    return {
      url: `${SITE}${r === '/' ? '' : r}`,
      lastModified: now,
      changeFrequency: depth <= 1 ? 'weekly' : 'monthly',
      priority: depth === 0 ? 1 : depth === 1 ? 0.9 : 0.7,
    };
  });
}
