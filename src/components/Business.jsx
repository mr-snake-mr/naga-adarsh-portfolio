import ModeSwitch from './ModeSwitch';

// BUSINESS MODE.
//
// Deliberately a different design system to the recruiter page, not a retint of
// it. The recruiter page is a maximalist four-ink poster: it is arguing that the
// person can do the work. This page is a sales sheet: it is answering "what do I
// get, what does it cost, how fast". Three colours only — paper, ink, one
// signal orange — so the eye goes to the price and the button, and nothing else
// competes with them.
//
// Every number here is a real one from the work: 92% F2 is the freshness model
// in patent application IN202641004962 A1, <100ms is the shortener, ₹10,000 is
// what the SubbaiH site actually sold for. Do not add invented stats — a
// prospect who checks one claim and finds it soft stops reading.

const MAIL = 'nagaadarsh354@gmail.com';
const PHONE = '+919003192319';
const PHONE_PRETTY = '+91 90031 92319';

const mailto = (subject, body) =>
  `mailto:${MAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

const WHATSAPP = `https://wa.me/${PHONE.replace('+', '')}?text=${encodeURIComponent(
  'Hi Naga — I need something built. Here is the short version:'
)}`;

export default function Business({ mode, onMode }) {
  return (
    <div className="biz">
      <header className="biz-bar">
        <div className="biz-bar-in">
          <a className="biz-brand" href="/" aria-label="Naga Adarsh">
            <span className="biz-stamp" aria-hidden="true">na</span>
            <b>naga adarsh</b>
          </a>
          <div className="biz-spacer" />
          <ModeSwitch mode={mode} onChange={onMode} />
          <a className="biz-cta-mini" href={WHATSAPP}>whatsapp me</a>
        </div>
      </header>

      <main>
        {/* ---------- hero ---------- */}
        <section className="biz-hero">
          <div className="biz-wrap">
            <div className="biz-eyebrow">
              <span className="biz-tag biz-tag--on">available for freelance</span>
              <span className="biz-tag">chennai · works remote</span>
              <span className="biz-tag">fixed quote in 24 hours</span>
            </div>

            <h1 className="biz-h1">
              <span>YOUR SITE</span>
              <span>SHOULD BE</span>
              <span>CLOSING <em>DEALS.</em></span>
            </h1>

            <div className="biz-hero-grid">
              <p className="biz-lede">
                I&rsquo;m Naga Adarsh. I build the websites, APIs and AI features small
                businesses actually run on. You get a <strong>fixed price before I start</strong>,
                working software in days rather than quarters, and handover notes so you are
                never locked in to me.
              </p>
              <div className="biz-hero-side">
                <span className="biz-mono">currently</span>
                <p>
                  Final-year B.Tech IT, graduating 2027. Taking two builds a month — the
                  deadline you get is a real one, because there is only one of me.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="biz-ticker" aria-hidden="true">
          <div>
            websites <span>✳</span> apis <span>✳</span> ai features <span>✳</span> fixes and speed{' '}
            <span>✳</span> fixed quotes <span>✳</span> handover notes <span>✳</span> websites{' '}
            <span>✳</span> apis <span>✳</span> ai features <span>✳</span> fixes and speed{' '}
            <span>✳</span> fixed quotes <span>✳</span> handover notes <span>✳</span>
          </div>
        </div>

        {/* No standalone evidence strip here on purpose. An F2 score, a redirect
            latency and an algorithm count are recruiter metrics: a shop owner
            cannot price any of them. The receipts live inside each offer
            instead, where they answer a question the buyer already has. */}
        {/* ---------- what you can buy ---------- */}
        <section className="biz-sec">
          <div className="biz-wrap">
            <div className="biz-head">
              <span className="biz-num">01 / what you can buy</span>
              <h2 className="biz-h2">Three ways to hire me.</h2>
              <p className="biz-head-note">
                Every one is a fixed price agreed before work starts. No hourly billing, no
                surprise invoice at the end.
              </p>
            </div>

            <div className="biz-packs">
              <article className="biz-pack">
                <span className="biz-mono">01 · the site</span>
                <h3 className="biz-h3">Website</h3>
                <p className="biz-price">starts from ₹5,000<small>one page, price fixed in 24h</small></p>
                <ul>
                  <li>Landing page, portfolio or a five-page business site</li>
                  <li>Built to load fast on a phone on mobile data, not on your office wifi</li>
                  <li>Contact form or WhatsApp button wired up and tested</li>
                  <li>Deployed on your domain and your account, not mine</li>
                </ul>
                <div className="biz-proof">
                  <span className="biz-mono">proof</span>
                  <b className="biz-proof-lead">₹10,000 · five pages, paid, handed over</b>
                  <ul className="biz-receipts">
                    <li>
                      A Chennai tuition and daycare centre. Quoted before a line was written:
                      home, about, services, blog, contact.
                    </li>
                    <li>
                      Handover notes the owner still edits without calling me. Plus three more
                      client sites built in-house at Eagle Hi-Tech.
                    </li>
                  </ul>
                  <a
                    className="biz-proof-link"
                    href="https://drive.google.com/file/d/1pUfP7mcnX1AhtBRK5o1q-XyZDtyGZ6cA/view"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    read the handover doc
                  </a>
                </div>
                <div className="biz-when">5–10 days · one revision round</div>
              </article>

              <article className="biz-pack biz-pack--lead">
                <div className="biz-pack-kicker">
                  <span className="biz-mono">02 · the engine</span>
                  <span className="biz-mono">most asked</span>
                </div>
                <h3 className="biz-h3">Full-stack app</h3>
                <p className="biz-price">quoted<small>priced by scope, agreed upfront</small></p>
                <ul>
                  <li>React or Next.js in front; FastAPI, Flask or Spring Boot behind</li>
                  <li>Database, auth and the boring parts done properly</li>
                  <li>An admin view so you can see your own data without asking me</li>
                  <li>Deployed with every environment variable documented</li>
                </ul>
                <div className="biz-proof">
                  <span className="biz-mono">proof</span>
                  <b className="biz-proof-lead">330 tests · 92.59% coverage · 14 tables</b>
                  <ul className="biz-receipts">
                    <li>
                      ClearDeal, my own backend: reversible migrations, money in exact cents and
                      no floats anywhere. MIT, and the repo is public.
                    </li>
                    <li>
                      MeaningLock: 95 files with acceptance criteria and a risk register written
                      before any code existed.
                    </li>
                  </ul>
                  <a
                    className="biz-proof-link"
                    href="https://cleardeal.onrender.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    open the ClearDeal demo
                  </a>
                  <a
                    className="biz-proof-link"
                    href="https://github.com/mr-snake-mr/cleardeal"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    read the ClearDeal repo
                  </a>
                </div>
                <div className="biz-when">2–4 weeks · staged milestones</div>
              </article>

              <article className="biz-pack">
                <span className="biz-mono">03 · the unfair bit</span>
                <h3 className="biz-h3">AI feature</h3>
                <p className="biz-price">quoted<small>final price after a 20-minute call</small></p>
                <ul>
                  <li>Search your own documents and answer from them</li>
                  <li>Image scoring — the model in my patent application</li>
                  <li>A model wired into a tool you already pay for</li>
                  <li>Accuracy measured on your data before I call it finished</li>
                </ul>
                <div className="biz-proof">
                  <span className="biz-mono">proof</span>
                  <b className="biz-proof-lead">92% F2 · on 3,000+ real images</b>
                  <ul className="biz-receipts">
                    <li>
                      Published patent application IN202641004962 A1, for the freshness model that
                      scores produce from a photo.
                    </li>
                    <li>
                      FreshAI is live on Cloudflare Workers — LLaVA vision plus Llama 3.3 70B.
                      Not a screenshot; open it and use it.
                    </li>
                  </ul>
                  <a
                    className="biz-proof-link"
                    href="https://cf-ai-freshness-assistant.nagaadarsh354.workers.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    try the live model
                  </a>
                </div>
                <div className="biz-when">1–3 weeks · measured accuracy</div>
              </article>
            </div>

            <p className="biz-after">
              <strong>Something already broken?</strong> Slow pages, a layout that falls apart on a
              phone, accessibility problems, caching that never worked. That work is priced by the
              hour and unglamorous, which is exactly why it is easy to get done —{' '}
              <a className="biz-link" href={mailto('Something is broken on my site')}>
                tell me what is wrong
              </a>
              .
            </p>
          </div>
        </section>

        {/* ---------- process ---------- */}
        <section className="biz-sec">
          <div className="biz-wrap">
            <div className="biz-head">
              <span className="biz-num">02 / how it works</span>
              <h2 className="biz-h2">Four steps. No meetings you don&rsquo;t need.</h2>
            </div>
            <div className="biz-steps">
              <div>
                <h4>You write one message</h4>
                <p>What the business does, what you want to exist, and any deadline. A paragraph is enough.</p>
              </div>
              <div>
                <h4>I quote in 24h</h4>
                <p>Fixed price, fixed scope, delivery date. If it is out of my depth I say so and point you somewhere better.</p>
              </div>
              <div>
                <h4>50% starts the clock</h4>
                <p>Half now, half on delivery. You watch it being built on a link you can open at any time.</p>
              </div>
              <div>
                <h4>Handover, not lock-in</h4>
                <p>Code is yours, on your accounts, with notes explaining how to change things after I am gone.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- case ---------- */}
        <section className="biz-sec">
          <div className="biz-wrap">
            <div className="biz-head">
              <span className="biz-num">03 / a real one</span>
              <h2 className="biz-h2">Tuition centre, Chennai.</h2>
            </div>
            <div className="biz-case">
              <div className="biz-case-shot">
                <span className="biz-mono biz-dim">sept–oct 2025 · paid build</span>
                <div className="biz-case-big">
                  Five pages.<br /><em>One owner.</em><br />No agency.
                </div>
                <span className="biz-mono biz-dim">subbaih tuition &amp; daycare</span>
              </div>
              <div className="biz-case-body">
                <h3 className="biz-h3">What happened</h3>
                <p>
                  A tuition and daycare centre in Chennai had no site at all — parents were
                  ringing up to ask the same questions every day. I dealt with the owner directly,
                  quoted before starting, delivered home, about, services, blog and contact pages,
                  then deployed it and wrote the handover notes.
                </p>
                <ul className="biz-ticks">
                  <li>Quoted and agreed before a line was written</li>
                  <li>Five pages: home, about, services, blog, contact</li>
                  <li>Deployed to static hosting on their account</li>
                  <li>Handover document so the owner can edit it alone</li>
                </ul>
                <a
                  className="biz-link"
                  href="https://drive.google.com/file/d/1pUfP7mcnX1AhtBRK5o1q-XyZDtyGZ6cA/view"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  read the handover doc →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- more work ----------
            A buyer who has never heard of you is not buying a promise, they are
            buying evidence. These four are the ones that survive a check: the
            repo is public, the patent is published, and every number below is
            the one already stated on the recruiter page. No demos that might be
            dead — link the code and the patent, not a cold Hugging Face space. */}
        <section className="biz-sec" id="work">
          <div className="biz-wrap">
            <div className="biz-head">
              <span className="biz-num">03b / the other builds</span>
              <h2 className="biz-h2">Everything else I have shipped.</h2>
            </div>
            <div className="biz-works">
              <article className="biz-work">
                <span className="biz-mono biz-dim">backend · solo build</span>
                <h3 className="biz-h3">ClearDeal</h3>
                <p>
                  14 tables, reversible migrations, money held in exact cents, and 330 tests
                  at 92.59% coverage. Nothing ships that a test cannot describe.
                </p>
                <a
                  className="biz-link"
                  href="https://cleardeal.onrender.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  open the demo →
                </a>
                <a
                  className="biz-link"
                  href="https://github.com/mr-snake-mr/cleardeal"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  read the code →
                </a>
              </article>
              <article className="biz-work">
                <span className="biz-mono biz-dim">computer vision · patent</span>
                <h3 className="biz-h3">Freshness Indicator</h3>
                <p>
                  A MobileNetV2 model that scores produce freshness from a photo — 92% F2 on
                  3,000+ images. It is the subject of a published patent application.
                </p>
                <a
                  className="biz-link"
                  href="https://drive.google.com/file/d/1-oCO61LDZnqCTJXcOmF623QZO5dA4dUV/view"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  read the patent application →
                </a>
              </article>
              <article className="biz-work">
                <span className="biz-mono biz-dim">search over your documents</span>
                <h3 className="biz-h3">Scholar RAG Engine</h3>
                <p>
                  FAISS retrieval with ColBERT-style scoring and a cross-encoder reranker.
                  The reranker added 30&ndash;40% answer precision in my evaluation.
                </p>
                <a
                  className="biz-link"
                  href="https://github.com/mr-snake-mr/scholar-rag-engine"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  read the code →
                </a>
              </article>
              <article className="biz-work">
                <span className="biz-mono biz-dim">speed, measured</span>
                <h3 className="biz-h3">Nag-Link</h3>
                <p>
                  A URL shortener on Next.js, React and Redis. A redirect is one Redis read
                  and a 307, and in my own timing it resolves in under 100&nbsp;ms.
                </p>
                <a
                  className="biz-link"
                  href="https://nagssho.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  open it live →
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* ---------- faq ----------
            Visible answers, not just schema. FAQPage markup that is not on the
            page is a structured-data violation, and these are the five things a
            buyer actually asks before they send a message. */}
        <section className="biz-sec" id="faq">
          <div className="biz-wrap">
            <div className="biz-head">
              <span className="biz-num">04 / questions</span>
              <h2 className="biz-h2">The five things everyone asks.</h2>
            </div>
            <div className="biz-faq">
              <details open>
                <summary>How much does a website cost?</summary>
                <p>
                  Websites start from ₹5,000 for a single page. A five-page site, an app or an
                  AI feature is priced per scope once I know what you need, and you get the
                  number in writing within 24 hours before any work starts.
                </p>
              </details>
              <details>
                <summary>How long does it take?</summary>
                <p>
                  A single page is about 3 days. A five-page site is 5–10 days. A full-stack app
                  is 2–4 weeks, and an AI feature 1–3 weeks, depending on your data.
                </p>
              </details>
              <details>
                <summary>Do I have to pay everything upfront?</summary>
                <p>
                  No. Half starts the work, the other half is due on delivery. You see the build
                  on a live link the whole time.
                </p>
              </details>
              <details>
                <summary>Who owns the code when it is finished?</summary>
                <p>
                  You do. It is deployed to your domain and your accounts, with handover notes so
                  you or another developer can change it without me.
                </p>
              </details>
              <details>
                <summary>Do you work with businesses outside Chennai?</summary>
                <p>
                  Yes. I am in Chennai on IST and work remotely with clients anywhere — calls in
                  your working hours, updates in writing.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section className="biz-contact" id="contact">
          <div className="biz-wrap">
            <span className="biz-mono biz-signal">05 / start here</span>
            <h2 className="biz-h2 biz-h2--xl">
              Tell me what<br />should <em>exist.</em>
            </h2>
            <p className="biz-contact-lede">
              One paragraph is enough to start. You will have a fixed price and a delivery date
              within a day — and an honest &ldquo;this isn&rsquo;t my job&rdquo; if it isn&rsquo;t.
            </p>
            <div className="biz-contact-row">
              <a
                className="biz-btn biz-btn--fill"
                href={mailto(
                  'I need something built',
                  'What the business does:\nWhat I want to exist:\nDeadline, if any:'
                )}
              >
                email me →
              </a>
              <a className="biz-btn" href={WHATSAPP}>whatsapp</a>
              <a className="biz-btn" href={`tel:${PHONE}`}>{PHONE_PRETTY}</a>
            </div>
            <span className="biz-mono biz-foot-note">
              chennai, ist (gmt+5:30) · replies within a few hours · remote worldwide
            </span>
          </div>
        </section>
      </main>

      <footer className="biz-footer">
        <div className="biz-wrap biz-footer-in">
          <span className="biz-mono">© 2026 naga adarsh · business mode</span>
          <a href="/" onClick={(e) => { e.preventDefault(); onMode('recruiter'); }}>
            looking for a hire instead? recruiter view →
          </a>
        </div>
      </footer>
    </div>
  );
}
