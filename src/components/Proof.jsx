import { PosterHead } from './ui';

const PATENT = 'https://drive.google.com/file/d/1-oCO61LDZnqCTJXcOmF623QZO5dA4dUV/view';

const BADGES = [
  {
    tag: 'patent',
    title: 'Published patent application IN202641004962 A1 for AI-based freshness detection',
    tone: 'pink',
    href: PATENT,
  },
  {
    tag: 'hackathon',
    title: 'Smart India Hackathon, college-level finalist in 2024 and 2025',
    tone: 'acid',
  },
  {
    tag: 'certification',
    title: 'Microsoft Certified: Azure Developer Associate',
    tone: 'blue',
    href: 'https://learn.microsoft.com/api/credentials/share/en-us/NagaAdarsh-7898/699D12D414C38A62',
  },
  {
    tag: 'certification',
    title: 'Cisco CCNA 1, 2 and 3, Networking Academy',
    tone: 'paper',
  },
];

const PROFILES = [
  { value: '730+', cap: 'problems solved on LeetCode', href: 'https://leetcode.com/naga_adarsh_s', tone: 'pink' },
  { value: '1700+', cap: 'CodeChef rating, division 2', href: 'https://www.codechef.com/users/mr_snake_mr', tone: 'blue' },
  { value: '870+', cap: 'problems across platforms on Codolio', href: 'https://codolio.com/profile/fOaTXef', tone: 'acid' },
  { value: '92%', cap: 'F2 on 3,000+ freshness images', href: PATENT, tone: 'paper' },
];

const REPOS = [
  { name: 'smart-recommender-api', what: 'a product recommendation API', links: [{ label: 'code', href: 'https://github.com/mr-snake-mr/smart-recommender-api' }] },
  { name: 'telemetry', what: 'a small telemetry dashboard', links: [{ label: 'code', href: 'https://github.com/mr-snake-mr/telemetry' }, { label: 'live', href: 'https://telemetry-black.vercel.app' }] },
  { name: 'cf_ai_freshness_assistant', what: 'a Cloudflare experiment with the freshness model', links: [{ label: 'code', href: 'https://github.com/mr-snake-mr/cf_ai_freshness_assistant' }] },
];

export default function Proof() {
  return (
    <section className="section section--proof" id="credentials" data-component="proof" aria-labelledby="credentials-title">
      <div className="wrap">
        <PosterHead
          id="credentials-title"
          num="05"
          kicker="certificates and scores"
          title="proof"
          note="Certificates, hackathon results and coding profiles. Each ticket opens the original."
        />

        <ul className="tickets" data-component="proof-badges">
          {BADGES.map((badge) => {
            const inner = (
              <>
                <span className="ticket-tag">{badge.tag}</span>
                <span className="ticket-title">{badge.title}</span>
                {badge.href && <span className="ticket-open" aria-hidden="true">open ↗</span>}
              </>
            );
            return (
              <li key={badge.title} className={`ticket ticket--${badge.tone}`}>
                {badge.href ? (
                  <a href={badge.href} target="_blank" rel="noopener noreferrer">{inner}</a>
                ) : (
                  <div>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="scoreboard">
          <p className="score-label">
            competitive programming <span aria-hidden="true">(live profiles)</span>
          </p>
          <ul className="scores" aria-label="Coding profile numbers">
            {PROFILES.map((profile) => (
              <li key={profile.cap} className={`score score--${profile.tone}`}>
                <a href={profile.href} target="_blank" rel="noopener noreferrer">
                  <span className="score-value">{profile.value}</span>
                  <span className="score-cap">{profile.cap}</span>
                  <span className="score-go" aria-hidden="true">open →</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="ledger">
          <p className="ledger-label">smaller builds on github</p>
          <ul className="ledger-list">
            {REPOS.map((repo) => (
              <li key={repo.name}>
                <a className="ledger-name" href={repo.links[0].href} target="_blank" rel="noopener noreferrer">
                  {repo.name}
                </a>
                <span className="ledger-what">{repo.what}</span>
                <span className="ledger-links">
                  {repo.links.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label} <span aria-hidden="true">→</span>
                    </a>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
