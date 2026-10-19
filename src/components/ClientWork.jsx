import { SectionHeading } from './ui';

export default function ClientWork() {
  return (
    <section className="section" id="client" data-el="earth" data-component="client-strip" aria-labelledby="client-title">
      <div className="container">
        <SectionHeading
          id="client-title"
          index="03"
          accent="earth"
          title="experience & college"
          note="Two web roles, paid delivery, and the degree that runs alongside them."
        />

        <div className="client-grid">
          <article className="client-panel panel-earth" data-el="earth" data-component="client-panel">
            <span className="when">sep 2025 — oct 2025 · freelance · chennai</span>
            <h3>Freelance Web Developer — SubbaiH Tuition & Daycare</h3>
            <p className="body">
              Built a five-page site in HTML, CSS and JavaScript for a Chennai
              tuition and daycare centre (home, about, services, blog, contact).
              Handled requirements and delivery directly with the owner as a
              ₹10,000 paid engagement, then deployed it to static hosting and
              handed over written documentation.
            </p>
            <div className="card-links">
              <a
                className="text-link"
                href="https://drive.google.com/file/d/1pUfP7mcnX1AhtBRK5o1q-XyZDtyGZ6cA/view"
                target="_blank"
                rel="noopener noreferrer"
              >
                see the project documentation →
              </a>
            </div>
            <div className="facts">
              <span className="fact">html · css · javascript</span>
              <span className="fact">five pages</span>
              <span className="fact">static hosting</span>
              <span className="fact">owner handover</span>
            </div>
          </article>

          <article className="client-panel panel-water" data-el="water" data-component="client-panel">
            <span className="when">jun 2025 — jul 2025 · chennai</span>
            <h3>Web Developer — Eagle Hi-Tech Softclou Pvt Ltd</h3>
            <ul className="points">
              <li>
                Gathered client requirements and built three sites — two
                responsive HTML/CSS sites and one React app.
              </li>
              <li>
                Built React components with state management and CSS layouts,
                then checked cross-browser output.
              </li>
            </ul>
            <div className="facts">
              <span className="fact">react.js</span>
              <span className="fact">html · css</span>
              <span className="fact">javascript</span>
              <span className="fact">cross-browser testing</span>
            </div>
          </article>

          <article className="client-panel panel-wind" data-el="wind" data-component="client-panel">
            <span className="when">2023 — 2027 (expected)</span>
            <h3>B.Tech in Information Technology — Easwari Engineering College</h3>
            <p className="body">
              Chennai. Most of my projects and coursework sit in the full-stack,
              AI/ML and backend space, with data structures and algorithms as the
              base.
            </p>
            <div className="facts">
              <span className="fact">GPA 8.3/10</span>
              <span className="fact">chennai, in</span>
              <span className="fact">2023 — 2027 (expected)</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
