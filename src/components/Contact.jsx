const RESUME = { href: '/assets/resume.pdf?v=2026-10-19', download: 'Naga_Adarsh_Resume.pdf' };

const OFFERS = [
  {
    num: 'a',
    title: 'websites',
    body: 'Landing pages, portfolios and small marketing sites. Plain HTML, CSS and JavaScript, or React if the page needs state.',
  },
  {
    num: 'b',
    title: 'full-stack apps',
    body: 'React on the front, FastAPI, Flask or Spring Boot behind it, plus the database and the deploy.',
  },
  {
    num: 'c',
    title: 'AI features',
    body: 'Search over your own documents, image scoring, or a model wired into an app you already run.',
  },
  {
    num: 'd',
    title: 'fixes',
    body: 'Slow pages, broken layouts, accessibility problems, caching. The unglamorous work on something already live.',
  },
];

export default function Contact() {
  return (
    <section className="contact" id="contact" data-component="contact" aria-labelledby="contact-title">
      <div className="contact-field" aria-hidden="true">
        <span className="contact-ring" />
      </div>

      <div className="wrap">
        <p className="contact-slug">
          <span className="contact-num" aria-hidden="true">06</span>
          <span className="contact-kicker">contact</span>
        </p>

        <h2 className="contact-title" id="contact-title">
          <span className="contact-line">let&rsquo;s build</span>
          <span className="contact-line contact-line--alt">something</span>
          <span className="contact-line">
            useful<span className="contact-dot">.</span>
          </span>
        </h2>

        <div className="contact-body">
          <div className="contact-main">
            <a
              className="contact-mail"
              href="mailto:nagaadarsh354@gmail.com?subject=Let%27s%20work%20together"
            >
              nagaadarsh354@gmail.com
            </a>
            <p className="contact-sub">
              I&rsquo;m looking for SDE, full-stack or AI/ML roles from 2027. I also take
              freelance work now: websites, APIs and computer vision. Based in Chennai
              (IST), happy to work remotely.
            </p>
            <div className="contact-actions">
              <a className="btn btn--acid" href="mailto:nagaadarsh354@gmail.com?subject=Let%27s%20work%20together">
                email me <span aria-hidden="true">→</span>
              </a>
              <a className="btn btn--paper" href="tel:+919003192319">
                +91 90031 92319
              </a>
              <a className="btn btn--ghost" href={RESUME.href} download={RESUME.download}>
                résumé pdf <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="offers">
            <p className="offers-label">what i can do for you</p>
            <ol className="offers-list">
              {OFFERS.map((offer) => (
                <li key={offer.num}>
                  <span className="offer-num" aria-hidden="true">{offer.num}</span>
                  <div>
                    <p className="offer-title">{offer.title}</p>
                    <p className="offer-body">{offer.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
