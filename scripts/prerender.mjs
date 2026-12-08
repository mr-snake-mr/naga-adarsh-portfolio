// Bakes the rendered markup into the built HTML for every route.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
//
// Two routes, one template. '/' is the recruiter page and '/business' is the
// sales page; each is rendered separately so neither ships an empty #root and
// each gets its own title, description and canonical.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = process.cwd();
const templatePath = path.join(root, 'dist', 'index.html');
const bundlePath = path.join(root, '.prerender', 'entry-server.js');

const MARKER = '<div id="root"></div>';

const ROUTES = [
  {
    out: 'dist/index.html',
    mode: 'recruiter',
    url: 'https://nag.is-a.dev/',
    title: 'Naga Adarsh · SDE · Full Stack · AI/ML',
    description:
      'Naga Adarsh is a final-year B.Tech IT student in Chennai, graduating in 2027. He builds web apps and AI tools in Python and React, including a freshness model behind a published patent application.',
  },
  {
    out: path.join('dist', 'business', 'index.html'),
    mode: 'business',
    url: 'https://nag.is-a.dev/business',
    title: 'Naga Adarsh · websites, apps and AI features for small business',
    description:
      'Freelance builds from Chennai: websites from ₹10,000, full-stack apps and AI features. Fixed quote within 24 hours, handover notes included, deployed on your own accounts.',
  },
];

const { render } = await import(pathToFileURL(bundlePath).href);
const template = await readFile(templatePath, 'utf8');

if (!template.includes(MARKER)) {
  throw new Error(`prerender: ${MARKER} not found in dist/index.html`);
}

// Replace the value of a <meta property|name="..."> tag in the template.
function setMeta(html, key, value) {
  const attr = key.startsWith('og:') || key.startsWith('twitter:') ? 'property' : 'name';
  const escaped = value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const pattern = new RegExp(`(<meta\\s+(?:property|name)=["']${key}["']\\s+content=)["'][^"']*["']`, 'i');
  if (pattern.test(html)) return html.replace(pattern, `$1"${escaped}"`);
  void attr;
  return html;
}

for (const route of ROUTES) {
  const markup = render(route.mode);

  if (typeof markup !== 'string' || markup.length < 2000) {
    throw new Error(`prerender: ${route.mode} markup looks wrong (${markup?.length ?? 0} chars)`);
  }

  let html = template
    .replace(MARKER, `<div id="root">${markup}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${route.title}</title>`)
    .replace(
      /(<link\s+rel=["']canonical["']\s+href=)["'][^"']*["']/i,
      `$1"${route.url}"`
    );

  html = setMeta(html, 'description', route.description);
  html = setMeta(html, 'og:title', route.title);
  html = setMeta(html, 'og:description', route.description);
  html = setMeta(html, 'og:url', route.url);

  const outPath = path.join(root, route.out);
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, html);
  console.log(`prerender: ${route.out} (${route.mode}) — ${markup.length} chars`);
}
