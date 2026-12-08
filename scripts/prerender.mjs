// Bakes the rendered markup into the built HTML for every route.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
//
// Two routes, one template. '/' is the recruiter page and '/business' is the
// sales page. Each is rendered separately so neither ships an empty #root, and
// each gets its own title, description, canonical, social card and structured
// data — a second page sharing the first page's schema is worse than no schema,
// because it tells Google both URLs describe the same thing.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = process.cwd();
const templatePath = path.join(root, 'dist', 'index.html');
const bundlePath = path.join(root, '.prerender', 'entry-server.js');

const MARKER = '<div id="root"></div>';
const SITE = 'https://nag.is-a.dev';

// The five questions on /business, in the same words the page shows. FAQ markup
// that is not visible on the page breaks Google's structured-data rules, so
// these are kept here and in Business.jsx deliberately in step.
const FAQ = [
  {
    q: 'How much does a website cost?',
    a: 'Websites start from ₹5,000 for a single page. A five-page site, an app or an AI feature is priced per scope once I know what you need, and you get the number in writing within 24 hours before any work starts.',
  },
  {
    q: 'How long does it take?',
    a: 'A single page is about 3 days. A five-page site is 5–10 days. A full-stack app is 2–4 weeks, and an AI feature 1–3 weeks, depending on your data.',
  },
  {
    q: 'Do I have to pay everything upfront?',
    a: 'No. Half starts the work, the other half is due on delivery. You see the build on a live link the whole time.',
  },
  {
    q: 'Who owns the code when it is finished?',
    a: 'You do. It is deployed to your domain and your accounts, with handover notes so you or another developer can change it without me.',
  },
  {
    q: 'Do you work with businesses outside Chennai?',
    a: 'Yes. I am in Chennai on IST and work remotely with clients anywhere — calls in your working hours, updates in writing.',
  },
];

const BUSINESS_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE}/#person`,
      name: 'Naga Adarsh',
      alternateName: ['nag'],
      url: `${SITE}/`,
      email: 'mailto:nagaadarsh354@gmail.com',
      telephone: '+91-90031-92319',
      jobTitle: 'Freelance web developer and AI engineer',
      address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressCountry: 'IN' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Easwari Engineering College' },
      sameAs: [
        'https://github.com/mr-snake-mr',
        'https://linkedin.com/in/naga-adarsh',
        'https://leetcode.com/naga_adarsh_s',
      ],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE}/#service`,
      name: 'Naga Adarsh — websites, apps and AI features',
      description:
        'Freelance builds for small businesses: websites from ₹5,000, full-stack apps and AI features, with a fixed price agreed before work starts and handover notes on delivery.',
      url: `${SITE}/business`,
      image: `${SITE}/og-image.png`,
      email: 'nagaadarsh354@gmail.com',
      telephone: '+91-90031-92319',
      priceRange: '₹5,000+',
      currenciesAccepted: 'INR',
      paymentAccepted: 'Bank transfer, UPI, card',
      founder: { '@id': `${SITE}/#person` },
      provider: { '@id': `${SITE}/#person` },
      address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressCountry: 'IN' },
      areaServed: [
        { '@type': 'City', name: 'Chennai' },
        { '@type': 'Country', name: 'India' },
      ],
      knowsAbout: ['web development', 'full-stack development', 'AI integration', 'computer vision'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Freelance build services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Website build',
              description:
                'Landing page, portfolio or five-page business site, built to load fast on a phone, deployed on your own domain.',
            },
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: '5000',
              priceCurrency: 'INR',
              valueAddedTaxIncluded: false,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Full-stack application',
              description:
                'React or Next.js front end with FastAPI, Flask or Spring Boot behind it, plus database, auth and deployment. Priced by scope.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'AI feature',
              description:
                'Search over your own documents, image scoring, or a model wired into a tool you already run. Priced by scope.',
            },
          },
        ],
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE}/business#webpage`,
      url: `${SITE}/business`,
      name: 'Naga Adarsh · websites, apps and AI features for small business',
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#service` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}/og-image.png` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE}/business#faq`,
      isPartOf: { '@id': `${SITE}/business#webpage` },
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

const ROUTES = [
  {
    out: 'dist/index.html',
    mode: 'recruiter',
    url: `${SITE}/`,
    title: 'Naga Adarsh · SDE · Full Stack · AI/ML',
    description:
      'Naga Adarsh is a final-year B.Tech IT student in Chennai, graduating in 2027. He builds web apps and AI tools in Python and React, including a freshness model behind a published patent application.',
    twitterTitle: 'Naga Adarsh · SDE · Full Stack · AI/ML',
    twitterDescription:
      'Web and AI projects in Python and React, a published patent application, two Smart India Hackathon finals and paid client work.',
  },
  {
    out: path.join('dist', 'business', 'index.html'),
    mode: 'business',
    url: `${SITE}/business`,
    title: 'Naga Adarsh · websites from ₹5,000, apps and AI features',
    description:
      'Freelance builds from Chennai: websites starting from ₹5,000, with full-stack apps and AI features priced per scope. Fixed price agreed in 24 hours, deployed on your own accounts, handover notes included.',
    twitterTitle: 'Websites from ₹5,000 · Naga Adarsh, freelance developer in Chennai',
    twitterDescription:
      'Websites, full-stack apps and AI features for small businesses. Fixed price in 24 hours, half upfront, handover notes on delivery.',
    jsonLd: BUSINESS_LD,
    keywords:
      'freelance web developer Chennai, website cost India, hire web developer Chennai, small business website, AI feature development, full stack developer freelance',
  },
];

const { render } = await import(pathToFileURL(bundlePath).href);
const template = await readFile(templatePath, 'utf8');

if (!template.includes(MARKER)) {
  throw new Error(`prerender: ${MARKER} not found in dist/index.html`);
}

// Replace the content of a <meta property|name="key"> tag. Multiline tags in the
// template are matched too, because \s covers the newlines inside them.
function setMeta(html, key, value) {
  const escaped = value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const pattern = new RegExp(
    `(<meta\\s+(?:property|name)=["']${key}["']\\s+content=)["'][\\s\\S]*?["']`,
    'i'
  );
  return pattern.test(html) ? html.replace(pattern, `$1"${escaped}"`) : html;
}

for (const route of ROUTES) {
  const markup = render(route.mode);

  if (typeof markup !== 'string' || markup.length < 2000) {
    throw new Error(`prerender: ${route.mode} markup looks wrong (${markup?.length ?? 0} chars)`);
  }

  let html = template
    .replace(MARKER, `<div id="root">${markup}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${route.title}</title>`)
    .replace(/(<link\s+rel=["']canonical["']\s+href=)["'][^"']*["']/i, `$1"${route.url}"`);

  html = setMeta(html, 'description', route.description);
  html = setMeta(html, 'og:title', route.title);
  html = setMeta(html, 'og:description', route.description);
  html = setMeta(html, 'og:url', route.url);
  html = setMeta(html, 'twitter:title', route.twitterTitle);
  html = setMeta(html, 'twitter:description', route.twitterDescription);

  if (route.keywords) {
    html = setMeta(html, 'keywords', route.keywords);
    html = setMeta(html, 'twitter:image:alt', route.title);
    html = setMeta(html, 'og:image:alt', route.title);
  }

  // Swap the whole graph rather than appending to it: two @graph blocks on one
  // page describe two different things and search engines pick neither.
  if (route.jsonLd) {
    html = html.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json">\n${JSON.stringify(route.jsonLd, null, 2)}\n    </script>`
    );
  }

  const outPath = path.join(root, route.out);
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, html);
  console.log(`prerender: ${route.out} (${route.mode}) — ${markup.length} chars`);
}

