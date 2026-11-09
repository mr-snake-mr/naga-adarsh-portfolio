// Two printed bands between chapters. The words are real — the stack and the
// roles — but the movement is decoration, so the whole thing is hidden from
// screen readers and the same information is offered once as plain text.

const STACK = [
  'python', 'java', 'sql', 'javascript', 'typescript', 'fastapi', 'flask',
  'spring boot', 'react', 'next.js', 'tensorflow', 'keras', 'opencv', 'faiss',
  'colbert', 'redis', 'docker', 'git',
];

const ROLES = [
  'open to work', 'sde', 'full-stack', 'ai / ml', 'freelance builds',
  'chennai', 'class of 2027', '2027 grad',
];

function Row({ items, tone, reverse }) {
  return (
    <div className={`ticker-row ticker-row--${tone}${reverse ? ' is-reverse' : ''}`}>
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <span className="ticker-set" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
            {items.map((word) => (
              <span className="ticker-item" key={`${copy}-${word}`}>
                {word}
                <i className="ticker-star" aria-hidden="true">✳</i>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="ticker" data-component="marquee">
      <Row items={STACK} tone="ink" />
      <Row items={ROLES} tone="pink" reverse />
      <p className="sr-only">
        Tools: python, java, sql, javascript, typescript, fastapi, flask, spring boot,
        react, next.js, tensorflow, keras, opencv, faiss, colbert, redis, docker, git.
        Open to SDE, full-stack and AI/ML roles, and to freelance builds. Based in Chennai,
        graduating 2027.
      </p>
    </div>
  );
}

