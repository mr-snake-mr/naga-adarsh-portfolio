# naga-adarsh-portfolio

<p align="center">
  <a href="https://nag.is-a.dev/"><img src="https://img.shields.io/badge/LIVE_SITE-OPEN_NAG.IS-A.DEV-00E676?style=for-the-badge&amp;labelColor=043C2A&amp;logo=googlechrome&amp;logoColor=white" alt="Open the live live_site" height="46"></a>
</p>

<h3 align="center"><a href="https://nag.is-a.dev/">&#9654; Live site: nag.is-a.dev</a></h3>


Source for my personal site — **live at [nag.is-a.dev](https://nag.is-a.dev/)**.

Naga Adarsh · final-year B.Tech IT student in Chennai · computer vision, retrieval and backend work.

The site is built as **OVERPRINT — issue 01**: a maximalist stack of risograph
posters (four inks, misregistration, halftone, ticker bands) over a strict grid,
with every desktop chapter sized to exactly one screen. The old editorial design
is gone; nothing from it is reused.

- **Live site:** https://nag.is-a.dev/
- **Design system + decisions:** [DESIGN.md](DESIGN.md)
- **SEO/GEO audit and measurements:** [SEO-AUDIT.md](SEO-AUDIT.md)

## Stack

React 18 + Vite 5, hand-written CSS, no CSS framework, no UI kit, no tracking. The page is
prerendered to static HTML at build time (`scripts/prerender.mjs`) and hydrated in the browser,
so the content is present without JavaScript. Fonts are self-hosted from `public/fonts` (latin
subsets). Deployed on Vercel.

## Develop

```bash
npm install
npm run dev      # dev server
npm run build    # client build → SSR bundle → prerender into dist/
npm run preview  # serve dist/
```

There is no test suite; `npm run build` and a manual pass over the built output are the checks.

## Content

Everything on the site is factual and verifiable: the patent application (IN202641004962 A1),
the Smart India Hackathon finals, the Azure certification, the client work, and the three
projects each link to their public repository.
