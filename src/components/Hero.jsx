const PATENT = 'https://drive.google.com/file/d/1-oCO61LDZnqCTJXcOmF623QZO5dA4dUV/view';

// Four numbers, each one a real link.
const RECEIPTS = [
  { value: '01', label: 'patent application', detail: 'IN202641004962 A1', href: PATENT, tone: 'pink' },
  { value: '×2', label: 'sih finalist', detail: '2024 and 2025', tone: 'blue' },
  { value: '730+', label: 'leetcode problems', detail: 'naga_adarsh_s', href: 'https://leetcode.com/naga_adarsh_s', tone: 'acid' },
  { value: '1700+', label: 'codechef rating', detail: 'div. 2', href: 'https://www.codechef.com/users/mr_snake_mr', tone: 'orange' },
];

const FACTS = [
  { k: 'based', v: 'chennai, india' },
  { k: 'degree', v: 'b.tech it, easwari (2027)' },
  { k: 'now', v: 'computer vision and search' },
  { k: 'status', v: 'open to full-time and freelance' },
];

export default function Hero() {
  return (
    <section className="hero" id="top" data-component="hero" aria-labelledby="hero-title">
      <div className="hero-field" aria-hidden="true">
        <span className="hero-blob hero-blob--pink" />
        <span className="hero-blob hero-blob--blue" />
        <span className="hero-halftone" />
      </div>

      <div className="hero-in">
        <div className="hero-top">
          <p className="hero-vol">portfolio · 2026</p>
          <p className="hero-status">
            <span className="hero-dot" aria-hidden="true" />
            open to sde, full-stack and ai/ml roles
          </p>
          <p className="hero-place">chennai, india · graduating 2027</p>
        </div>

        <div className="hero-title-wrap">
          <h1 className="hero-title" id="hero-title">
            <span className="hero-word" data-word="naga">naga</span>
            <span className="hero-word hero-word--two" data-word="adarsh">adarsh</span>
          </h1>
          <span className="hero-seal" aria-hidden="true">
            <span>portfolio</span>
            <span>issue 01</span>
            <span>2026</span>
          </span>
        </div>

        <div className="hero-lower">
          <div className="hero-lead-col">
            <p className="hero-lead">
              I&rsquo;m in my final year of B.Tech IT in Chennai and graduate in 2027.
              I build web apps and AI tools, mostly in Python and React. Recent work
              includes a freshness model behind a published patent application, a paper
              search engine built on FAISS and ColBERT, and a URL shortener with Redis
              caching.
            </p>
            <div className="hero-actions">
              <a className="btn btn--ink" href="#work">
                see projects <span aria-hidden="true">↘</span>
              </a>
              <a
                className="btn btn--pink"
                href="mailto:nagaadarsh354@gmail.com?subject=Let%27s%20work%20together"
              >
                email me <span aria-hidden="true">→</span>
              </a>
            </div>
            <p className="hero-footnote">
              The numbers below open the patent and my coding profiles.
            </p>
          </div>

          <aside className="spec" aria-label="Quick facts">
            <p className="spec-head">
              <span>quick facts</span>
              <span aria-hidden="true">/01</span>
            </p>
            <dl className="spec-list">
              {FACTS.map((fact) => (
                <div className="spec-row" key={fact.k}>
                  <dt>{fact.k}</dt>
                  <dd>{fact.v}</dd>
                </div>
              ))}
            </dl>
            <a className="spec-link" href="https://github.com/mr-snake-mr" target="_blank" rel="noopener noreferrer">
              code on github <span aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>

        <ul className="receipts" aria-label="Verifiable numbers">
          {RECEIPTS.map((item) => (
            <li className={`receipt receipt--${item.tone}`} key={item.label}>
              <span className="receipt-value">{item.value}</span>
              <span className="receipt-label">{item.label}</span>
              <span className="receipt-detail">{item.detail}</span>
              {item.href && (
                <a className="receipt-hit" href={item.href} target="_blank" rel="noopener noreferrer">
                  <span className="sr-only">{item.label}, open</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
