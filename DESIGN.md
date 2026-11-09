# OVERPRINT — issue 01

Design system for **nag.is-a.dev**, v2. The previous editorial system is gone; this
document describes what replaced it and why.

The site is built as a stack of risograph posters pasted to a wall: four inks, one
sheet of newsprint, deliberate misregistration, and a strict grid hiding under the
collage. Maximalism on the surface, one clear reading order underneath.

---

## 1. Why maximalism, and how it stays hireable

Maximalism is not "no rules". It is abundance with a hierarchy: layered elements,
saturated colour, mixed type, texture and pattern — arranged so the eye is still
led. Contemporary design writing describes the current shift as a reaction against
interchangeable minimalism: organic/anti-grid layouts, expressive typography and
tactile surfaces, with the warning that structure and accessibility must survive
underneath.

Three sources shaped the direction (read before building):

- **Marcy Design, "Web Design Trends 2026"** — the move away from "minimalist
  sameness" toward expressive type, anti-grid layout and tactile texture; plus the
  non-negotiables: Core Web Vitals and WCAG 2.2, contrast on layered surfaces,
  reduced-motion support, and a logical reading order even in a broken grid.
  <https://www.marcy.com/web-design-trends-2026/>
- **Analytify, "15 Website Design Trends in 2026"** — names the maximalist return
  directly: "digital zines… bold neon… structured chaos", paired with a warning
  that accessibility is now central rather than optional.
  <https://analytify.io/website-design-trends/>
- **Design Formare, "Minimalism vs. Maximalism"** — the working definition used
  here: richness of detail, expressiveness, layering/overlap; best suited to
  portfolios and visually-driven work.
  <https://www.designformare.com/minimalism-vs-maximalism-graphic-web-design/>

A maximalist portfolio is a risk for an engineering candidate if it becomes noise.
The countermeasure is **the 15-second scan**:

1. **Name** — the largest object on the page, unmissable, top-left, above the fold.
2. **Role + availability** — a black bar in the masthead: "open to sde ·
   full-stack and ai/ml roles", plus "chennai, india · graduating 2027".
3. **Proof** — four receipt tiles directly under the fold line: patent, SIH ×2,
   730+ LeetCode, 1700+ CodeChef. Numbers, not adjectives.
4. **Work** — three project posters, each with a metric and a link to code.
5. **Contact** — email, phone, CV, and a "what i can do for you" list.

Everything decorative is `aria-hidden` or CSS-only, so the scan above is also the
screen-reader and keyboard order.

---

## 2. Palette — four inks, one paper

The palette is a CMYK overprint joke: process inks printed slightly out of register.

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#F2EAD9` | newsprint stock; page background, card stock |
| `--paper-2` | `#FBF6EA` | a cleaner sheet for panels on paper |
| `--ink` | `#14100C` | all body copy, borders, shadows, the lab chapter background |
| `--blue` | `#1F2BD6` | riso blue: experience chapter, ghost plates, links |
| `--pink` | `#FF2E88` | fluoro pink: work card 01, tickets, progress rule, focus accents |
| `--acid` | `#E4FF4F` | acid yellow: hero field, metrics, primary CTA |
| `--orange` | `#FF5A1F` | overprint orange: date tags, fourth receipt |
| `--red` | `#D7192B` | error marks only (the lab's misclassified points) |

Rules:

- **Ink never sits on blue.** Blue surfaces carry paper-coloured type (≈8:1).
  Ink-on-pink (≈5.7:1), ink-on-acid, ink-on-orange and paper-on-ink all clear AA
  for body text; coloured fields are used for display type where 3:1 is the floor.
- **One dominant ink per chapter.** Hero acid → work paper → lab ink → experience
  blue → credentials paper → contact ink. The chapter colour is a wayfinding cue,
  not decoration.
- **Colour never carries meaning alone.** Links are underlined, the active nav item
  is inverted, verdicts are named in words as well as colour.

---

## 3. Type — four voices, each with a job

| Family | Weights | Job |
|---|---|---|
| **Anton** | 400 | poster display: name, chapter titles, card titles, numerals |
| **Instrument Serif Italic** | 400 | editorial counterpoint: chapter notes, pull-quotes |
| **Space Grotesk** | 500, 700 | body copy and the email address |
| **JetBrains Mono** | 400, 700 | labels, metadata, tags, buttons, all numbers-as-data |

All four are self-hosted latin subsets in `public/fonts` (7 files). Nothing is
fetched from a third-party origin before first paint; Anton, Space Grotesk 500 and
JetBrains Mono 700 are preloaded.

**Scale** is viewport-height aware, so the design keeps its proportions instead of
overflowing a short laptop:

```css
/* hero name */
font-size: clamp(3.4rem, min(13.6vw, 20.5vh), 12rem);

/* chapter titles */
font-size: clamp(2.4rem, min(5.6vw, 7.4vh), 4.6rem);
```

Display type is uppercase with negative tracking (`-0.015em`) and tight leading
(`0.88` hero, `0.9` titles). Body copy stays at a 1.45–1.6 line height and is
capped at 44–54 characters.

---

## 4. Layout — one chapter per screen

This is the structural rule that keeps maximalism usable.

```css
@media (min-width: 1024px) {
  .section {
    display: flex;
    align-items: center;
    min-height: calc(100svh - 62px); /* 62px = masthead */
    padding-block: clamp(22px, 3.4vh, 40px);
  }
}
```

Measured result:

| Viewport | Masthead | Chapter height | First screen |
|---|---|---|---|
| 1440 × 900 | 61 px | 838 px | hero 752 + ticker 83 = 835 px |
| 1366 × 768 | 61 px | 706 px | hero 620 + ticker 83 = 703 px |

### The fit layer (short desktops)

A `min-height` is only half the promise: browser chrome and Windows display
scaling shrink the CSS viewport (1920×1080 at 150% reports 1280×720), and some
chapters would grow past the budget. Two things close that gap:

1. **A CSS tier** at `(min-width: 1024px) and (max-height: 780px)` trims section
   padding, the chapter masthead, the hero name and body sizes, and removes the
   barcode strip.
2. **`src/fit.js`** measures each chapter's inner wrapper against the real budget
   (`innerHeight − masthead`, minus the ticker for the hero) and, if it still
   overflows, applies a `zoom` factor (floor 0.7) to that wrapper. `zoom` reflows
   layout rather than rasterising it, so text stays sharp and line lengths settle
   instead of being squeezed. It only ever scales down, runs on resize and after
   fonts load, and is a no-op below 1024px, where natural scrolling is correct.

Measured after both: **every chapter ≤ available height and zero horizontal
overflow** at 1920×1080, 1680×1050, 1600×900, 1536×864, 1440×900, 1440×700,
1366×768, 1366×650, 1280×800, 1280×720, 1280×680 and 1152×700. At 1440×900 and
1280×720 the fit factor is exactly 1 — the CSS alone is enough; the layer only
engages on genuinely short windows (0.93 hero at 1366×650, 0.96 lab, 0.97
credentials).

Consequences:

- Scrolling lands on a whole poster, never a half-cut card. `scroll-margin-top:
  61px` makes anchor jumps align the chapter exactly under the bar.
- The hero's name, spec card and four receipts share the first screen with both
  ticker bands.
- The work chapter runs three cards **side by side** (not stacked) so the three
  projects read as one comparison.
- A `@media (min-width: 1024px) and (max-height: 820px)` pass trims display sizes
  and paddings for 768px-tall laptops.
- Under 1024px the constraint is released: mobile scrolls naturally, cards stack,
  rotations flatten and shadows shorten.

Grid: a 1240px content width (`--wrap`) with 24px gutters (16px on phones).
Internally, cards and panels use 3- and 4-column grids; the asymmetry comes from
rotation and offset, not from a broken reading order.

---

## 5. The print devices

Each device has one job and is used sparingly enough to stay legible.

- **Misregistration.** The hero name is printed three times: ink on top, a blue
  keyline offset `+9px`, a pink solid offset `+20px` in `multiply`. Implemented
  with `::before`/`::after` and `attr(data-word)`, so the three copies can never
  drift out of sync with the text. Chapter titles use a single `attr(data-ghost)`
  outline at 32% for the same effect; it is suppressed on the ink chapter, where
  it reads as dirt.
- **Halftone.** A 7px radial-gradient dot screen multiplied over the hero field.
  Cheap, resolution-independent, no image request.
- **Grain.** One tiled SVG `feTurbulence` sheet, fixed over the whole page at 14%
  multiply. It is the only "texture image" and it is generated by the browser.
- **Hard shadows.** `10px 10px 0 var(--ink)` on cards and the lab; no blur, ever.
- **Tape.** A 26×10px rotated bar at 35% opacity beside a card's category label.
- **Stickers.** Rotated bordered labels with a hard shadow: the portfolio seal, the
  GPA seal, the metric chips, the CV pill.
- **Barcode.** A repeating-linear-gradient of uneven bars, used as a card footer
  and in the page footer. Purely typographic rhythm.
- **Ticker.** Two marquee bands between hero and work, in opposite directions.
  The words are real (the stack, the roles); the movement is decoration, so the
  band is `aria-hidden` and the same information is repeated once as `.sr-only`
  text.
- **Numbered chapters.** 01 work, 02 the lab, 03 experience, 04 credentials,
  05 contact, 06 the closing poster. The numbering is repeated in the nav and the
  slug line, which is what makes the density feel edited rather than random.

---

## 6. Components

- **Masthead (`.bar`)** — sticky, paper, 3px ink rule. Stamp logo, numbered nav,
  CV pill, acid "hire me" pill, and a scroll-progress rule in pink. Under 1120px
  the nav collapses to a full-screen drawer that starts *below* the bar, so the
  close control is always visible.
- **Project poster (`.work-card`)** — three colourways (pink, blue, acid), each
  with numeral, category, display title, story, receipt-style bullets, one rotated
  metric chip, link buttons, tag chips, barcode. Rotations: −1.1°, +0.8°, −0.6°;
  hover straightens the card and deepens the shadow.
- **Lab panel (`.lab`)** — the interactive neural network keeps its original logic
  and gets a lab-report frame: preset tabs, an expandable "what am I looking at?",
  a hardware diagram, the decision map canvas, and a verdict strip. Canvas colours
  are read from CSS custom properties on the chapter, so re-inking the section
  re-inks the plot.
- **Experience card** — date stamp, role, body, fact chips; the degree card carries
  a circular 8.3 GPA seal that hangs off its bottom edge.
- **Credential ticket** — four across on desktop, with a perforated-ticket feel,
  a category tag and an "open ↗" affordance. Numbers get their own scoreboard of
  four blocks below.
- **Repo ledger** — a three-column table (name / what / links) that turns acid on
  hover; the most restrained component on the page, on purpose.
- **Contact poster** — three display lines ("let's build / something / loud."),
  the email as the largest link on the site, phone and CV buttons, and a
  "what you can hire me for" list (sites, full-stack apps, AI features, fixes).

---

## 7. Motion

- Ticker: 42s / 34s linear, `translate3d(-50%)` over a duplicated set for a
  seamless loop.
- Cards: 160ms transform + shadow only.
- Buttons: 120ms press with the shadow collapsing from 4px to 1px.
- Scroll progress: rAF-throttled, passive listener.
- `prefers-reduced-motion: reduce` kills every animation and transition, and
  disables smooth scrolling. No parallax, no scroll-jacking, nothing that takes
  control away from the reader.

---

## 8. Accessibility & performance contract

- Semantic landmarks: `header`, `nav`, `main`, `section[aria-labelledby]`, `footer`;
  one `h1`, one `h2` per chapter.
- Skip link, visible `:focus-visible` outline in `currentColor` at 3px offset (so
  it works on every ink), 44px+ touch targets on mobile.
- Decorative layers (blobs, halftone, grain, barcodes, tickers) are `aria-hidden`
  or pseudo-elements; the hidden marquee text is duplicated for screen readers.
- The neural-net neurons are real buttons (`role="button"`, `tabIndex`, `Enter`/
  `Space`, `aria-pressed`), and the verdict is a `role="status"` live region.
- `forced-colors` fallback drops the ghost plates and restores CanvasText borders.
- Performance: no raster images in the page (the OG image is the only PNG), no
  tracking, no CSS framework, ~37KB CSS and ~183KB JS uncompressed, all content
  prerendered to static HTML at build time, fonts self-hosted and preloaded.
- Verified at 1440×900, 1366×768 and 390×844: zero horizontal overflow, zero
  console errors, every desktop chapter exactly one viewport tall.

---

## 9. Content rules

Unchanged from v1, because they are the reason the design can be this loud:

- Every claim is verifiable and linked: patent application IN202641004962 A1, two
  Smart India Hackathon college-level finals, Azure Developer Associate, Cisco
  CCNA 1–3, 730+ LeetCode, 1700+ CodeChef, 870+ Codolio, 92% F2.
- No invented metrics, no testimonials, no "10× engineer" language.
- The CV PDF is a real file with a cache-busting query string.
- Copy is lowercase in labels and sentence case in prose; the display face is
  uppercase by CSS, not by typing.

---

## 10. Files

```
src/styles.css              the whole system (tokens → components → responsive)
src/fit.js                 scale-to-fit for short desktop viewports
src/App.jsx                 chapter order
src/components/TopBar.jsx   masthead, progress rule, mobile drawer
src/components/Hero.jsx     name plates, spec card, receipts
src/components/Marquee.jsx  two ticker bands + sr-only equivalent
src/components/Projects.jsx three project posters
src/components/CnnLab.jsx   interactive network (logic unchanged)
src/components/net.js       pure-JS network
src/components/Experience.jsx
src/components/Proof.jsx    tickets, scoreboard, repo ledger
src/components/Contact.jsx  closing poster + hire list
src/components/Footer.jsx   barcode, socials, colophon
src/components/ui.jsx       PosterHead, IconLink
public/fonts/*.woff2        7 self-hosted latin subsets
public/og-image.png         1200×630 social card, same system
```


