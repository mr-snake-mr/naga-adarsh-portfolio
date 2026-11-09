import { PosterHead } from './ui';

export default function Experience() {
  return (
    <section className="section section--exp" id="experience" data-component="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <PosterHead
          id="experience-title"
          num="04"
          kicker="experience and college"
          title="work so far"
          note="Two web roles, a paid client site, and college running alongside."
          tone="paper"
        />

        <div className="exp-grid">
          <article className="exp-card exp-card--wide">
            <div className="exp-meta">
              <span className="exp-when">sep 2025 – oct 2025</span>
              <span className="exp-tag">freelance · chennai</span>
            </div>
            <h3 className="exp-title">Freelance Web Developer, SubbaiH Tuition &amp; Daycare</h3>
            <p className="exp-body">
              I built a five-page site for a tuition and daycare centre in Chennai: home,
              about, services, blog and contact. I dealt with the owner directly, quoted
              ₹10,000, delivered the site, deployed it to static hosting and wrote the
              handover notes.
            </p>
            <div className="exp-foot">
              <ul className="exp-facts">
                <li>html, css, javascript</li>
                <li>five pages</li>
                <li>static hosting</li>
                <li>handover notes</li>
              </ul>
              <a
                className="link-arrow"
                href="https://drive.google.com/file/d/1pUfP7mcnX1AhtBRK5o1q-XyZDtyGZ6cA/view"
                target="_blank"
                rel="noopener noreferrer"
              >
                read the handover doc <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>

          <article className="exp-card exp-card--tall">
            <div className="exp-meta">
              <span className="exp-when">jun 2025 – jul 2025</span>
              <span className="exp-tag">chennai</span>
            </div>
            <h3 className="exp-title">Web Developer, Eagle Hi-Tech Softclou Pvt Ltd</h3>
            <ul className="exp-list">
              <li>Talked to clients about what they needed, then built three sites: two in HTML and CSS, one in React.</li>
              <li>Wrote the React components and CSS layouts, and checked the result in different browsers.</li>
            </ul>
            <ul className="exp-facts">
              <li>react.js</li>
              <li>html, css</li>
              <li>javascript</li>
              <li>cross-browser testing</li>
            </ul>
          </article>

          <article className="exp-card exp-card--degree">
            <span className="exp-seal" aria-hidden="true">
              <b>8.3</b>
              <span>gpa / 10</span>
            </span>
            <div className="exp-meta">
              <span className="exp-when">2023–2027 (expected)</span>
              <span className="exp-tag">chennai</span>
            </div>
            <h3 className="exp-title">B.Tech in Information Technology, Easwari Engineering College</h3>
            <p className="exp-body">
              Coursework covers data structures and algorithms. Most of my projects are
              full-stack or AI/ML.
            </p>
            <ul className="exp-facts">
              <li>GPA 8.3/10</li>
              <li>2023–2027 (expected)</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
