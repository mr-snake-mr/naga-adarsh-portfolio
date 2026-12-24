import { PosterHead } from './ui';

const PROJECTS = [
  {
    numeral: '01',
    tone: 'orange',
    kind: 'backend · verifiable scope',
    title: 'ClearDeal',
    href: 'https://github.com/mr-snake-mr/cleardeal',
    story: 'An agreement kept as versioned sections, so a client\u2019s request can be checked against the one version you approved instead of argued about later.',
    done: [
      'Every claim the scope check makes has to cite a real clause and quote text that exists in that section, or it is marked NEEDS_CLARIFICATION instead of guessed at.',
      'Money in exact cents, 14 tables, migrations that run backwards, PayPal Orders v2 with verified webhook signatures.',
      'Wrote the API, schema, migrations and tests myself: 330 tests, 92.59% coverage, ruff clean.',
    ],
    metric: '330 tests',
    metricSub: '92.59% coverage, 14 tables',
    links: [
      { label: 'live demo', href: 'https://cleardeal.onrender.com/' },
      { label: 'view code', href: 'https://github.com/mr-snake-mr/cleardeal' },
    ],
    note: 'free tier sleeps, first load takes a minute',
    tags: ['python', 'fastapi', 'sqlalchemy', 'alembic', 'paypal', 'pytest'],
  },
  {
    numeral: '02',
    tone: 'pink',
    kind: 'computer vision · patent',
    title: 'AI-Based Freshness Indicator',
    href: 'https://github.com/mr-snake-mr/Real-Time-Freshness-Indicator',
    story: 'Take a photo of a fruit or vegetable and it gives a freshness score. This is the model in published patent application IN202641004962 A1.',
    done: [
      'Trained a MobileNetV2 CNN on 3,000+ fruit and vegetable images. It scored 92% F2 on the evaluation set.',
      'Added shelf-life decay modelling, so the score drops with age and triggers a spoilage alert.',
      'Put it behind a Flask API with OpenCV preprocessing and a React upload page.',
    ],
    metric: '92% F2',
    metricSub: 'on 3,000+ images',
    links: [
      { label: 'view code', href: 'https://github.com/mr-snake-mr/Real-Time-Freshness-Indicator' },
      { label: 'live demo', href: 'https://kishore200630-freshness-indicator.hf.space' },
      { label: 'patent', href: 'https://drive.google.com/file/d/1-oCO61LDZnqCTJXcOmF623QZO5dA4dUV/view' },
    ],
    tags: ['python', 'tensorflow', 'keras', 'opencv', 'flask', 'react'],
  },
  {
    numeral: '03',
    tone: 'blue',
    kind: 'retrieval-augmented qa',
    title: 'Scholar RAG Engine',
    href: 'https://github.com/mr-snake-mr/scholar-rag-engine',
    story: 'Type a research question and it answers using only the papers you give it.',
    done: [
      'Combined FAISS candidate retrieval with ColBERT-style late-interaction scoring over research papers.',
      'Added a cross-encoder reranker. In my evaluation it raised answer precision by 30–40%.',
      'Served it with FastAPI; the Gemini API writes the answer from the retrieved passages.',
    ],
    metric: '+30–40%',
    metricSub: 'answer precision',
    links: [
      { label: 'view code', href: 'https://github.com/mr-snake-mr/scholar-rag-engine' },
      { label: 'live demo', href: 'https://snakeeee-scholar-rag-engine.hf.space' },
    ],
    note: 'demo may cold-boot',
    tags: ['python', 'fastapi', 'faiss', 'colbert', 'sentence transformers'],
  },
  {
    numeral: '04',
    tone: 'acid',
    kind: 'full stack + caching',
    title: 'Nag-Link URL Shortener',
    href: 'https://github.com/mr-snake-mr/nag-shortener',
    story: 'A URL shortener in Next.js. React and TypeScript on the front, route handlers on the server, Upstash Redis for storage.',
    done: [
      'POST /api/shorten mints a slug and writes the target to Redis with a 90-day expiry; GET /<slug> answers a 307 straight from that key.',
      'The page keeps your own history in localStorage and copies the link; the redirect path itself is one Redis read.',
    ],
    metric: '<100 ms',
    metricSub: 'redirects, own timing',
    links: [
      { label: 'view code', href: 'https://github.com/mr-snake-mr/nag-shortener' },
      { label: 'live demo', href: 'https://nagssho.vercel.app' },
    ],
    tags: ['react', 'typescript', 'fastapi', 'redis', 'vercel'],
  },
];

export default function Projects() {
  return (
    <section className="section section--work" id="work" data-component="work" aria-labelledby="work-title">
      <div className="wrap">
        <PosterHead
          id="work-title"
          num="02"
          kicker="selected work"
          title="things i’ve built"
          note="I built the model, the API and the interface for each one. The numbers come from my own tests, and every card links to the code."
        />

        <div className="work-grid">
          {PROJECTS.map((project, i) => (
            <article className={`work-card work-card--${project.tone} work-card--p${i + 1}`} key={project.numeral}>
              <div className="work-head">
                <span className="work-num" aria-hidden="true">{project.numeral}</span>
                <p className="work-kind">
                  <span className="tape" aria-hidden="true" />
                  {project.kind}
                </p>
              </div>

              <h3 className="work-title">
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.title}
                </a>
              </h3>

              <p className="work-story">{project.story}</p>

              <ul className="work-list">
                {project.done.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className="work-metric">
                <b>{project.metric}</b>
                <span>{project.metricSub}</span>
              </p>

              <div className="work-links">
                {project.links.map((link, idx) => (
                  <a
                    className={`work-link${idx === 0 ? ' is-primary' : ''}`}
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label} <span aria-hidden="true">→</span>
                  </a>
                ))}
                {project.note && <span className="work-note">{project.note}</span>}
              </div>

              <ul className="work-tags" aria-label={`${project.title} stack`}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <span className="barcode" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
