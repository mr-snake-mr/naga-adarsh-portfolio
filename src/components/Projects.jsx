import { SectionHeading } from './ui';

const PROJECTS = [
  {
    numeral: '01',
    accent: 'a-fire',
    kind: 'computer vision · patent',
    title: 'AI-Based Freshness Indicator',
    href: 'https://github.com/mr-snake-mr/Real-Time-Freshness-Indicator',
    story: 'Point a camera at fruit and vegetables, and it scores how fresh they are — the model behind patent application IN202641004962 A1.',
    done: [
      'Trained a MobileNetV2 CNN on 3,000+ fruit and vegetable images, scoring 92% F2 on the evaluation set',
      'Added shelf-life decay modelling — the score falls with age and triggers a spoilage alert',
      'Deployed behind a Flask API with OpenCV preprocessing and a React upload page',
    ],
    pill: '92% F2 · 3,000+ images',
    links: [
      { label: 'view code', href: 'https://github.com/mr-snake-mr/Real-Time-Freshness-Indicator' },
      { label: 'live demo', href: 'https://kishore200630-freshness-indicator.hf.space' },
      { label: 'patent IN202641004962 A1', href: 'https://drive.google.com/file/d/1-oCO61LDZnqCTJXcOmF623QZO5dA4dUV/view' },
    ],
    tags: ['python', 'tensorflow', 'keras', 'opencv', 'flask', 'react'],
  },
  {
    numeral: '02',
    accent: 'a-water',
    kind: 'retrieval-augmented qa',
    title: 'Scholar RAG Engine',
    href: 'https://github.com/mr-snake-mr/scholar-rag-engine',
    story: 'Ask a research question in plain language, get an answer drawn from the papers you chose.',
    done: [
      'Combined FAISS candidate retrieval with ColBERT-style late-interaction scoring over research papers',
      'Added a cross-encoder reranker, which raised answer precision by 30–40% in my evaluation',
      'Served it with FastAPI; the Gemini API writes answers from the retrieved passages',
    ],
    pill: '+30–40% answer precision',
    links: [
      { label: 'view code', href: 'https://github.com/mr-snake-mr/scholar-rag-engine' },
      { label: 'live demo', href: 'https://snakeeee-scholar-rag-engine.hf.space', note: '(demo may cold-boot)' },
    ],
    tags: ['python', 'fastapi', 'faiss', 'colbert', 'sentence transformers'],
  },
  {
    numeral: '03',
    accent: 'a-earth',
    kind: 'full stack + caching',
    title: 'Nag-Link URL Shortener',
    href: 'https://github.com/mr-snake-mr/nag-shortener',
    story: 'A URL shortener with custom slugs — a React and TypeScript front end over a FastAPI service, cached in Redis.',
    done: [
      'Built the React and TypeScript front end on a FastAPI service with Upstash Redis',
      'Redirects resolve in under 100 ms on Vercel; Redis caching cut lookup time by about 60%',
    ],
    pill: '<100 ms redirects',
    links: [
      { label: 'view code', href: 'https://github.com/mr-snake-mr/nag-shortener' },
      { label: 'live demo', href: 'https://nagssho.vercel.app' },
    ],
    tags: ['react', 'typescript', 'fastapi', 'redis', 'vercel'],
  },
];

export default function Projects() {
  return (
    <section className="section" id="work" data-el="fire" data-component="work-showcase" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          id="work-title"
          index="01"
          accent="fire"
          title="selected work"
          note="Three things I built end to end, with the numbers they actually hit."
        />

        <div className="work-grid">
          {PROJECTS.map((project) => (
            <article
              className={`project-card ${project.accent ?? ''}`}
              data-el={project.accent ? project.accent.slice(2) : 'fire'}
              key={project.numeral}
              data-component="project-card"
            >
              <header className="card-head">
                <span className="card-numeral">{project.numeral}</span>
                <span className="card-kind">{project.kind}</span>
                <h3 className="card-title">
                  <a href={project.href} target="_blank" rel="noopener noreferrer">{project.title}</a>
                </h3>
              </header>

              <div className="card-body">
                <p className="card-story">{project.story}</p>

                <ul className="card-done">
                  {project.done.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <span className="card-pill">{project.pill}</span>

                <div className="card-links">
                  {project.links.map((link, i) => (
                    <a
                      key={link.label}
                      className={i === 0 ? 'link-cta' : 'text-link'}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label} →
                    </a>
                  ))}
                  {project.links.some((l) => l.note) && (
                    <span className="link-note">live demo may cold-boot</span>
                  )}
                </div>

                <div className="card-tags">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
