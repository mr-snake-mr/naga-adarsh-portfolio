import { useEffect, useState } from 'react';
import TopBar from './components/TopBar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Projects from './components/Projects';
import CnnLab from './components/CnnLab';
import Experience from './components/Experience';
import Proof from './components/Proof';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Business from './components/Business';
import { modeFromLocation, pathForMode } from './mode';

// Two audiences, one codebase. `initialMode` is passed by the prerenderer so the
// static HTML for each route already contains the right page — see
// scripts/prerender.mjs. The browser then hydrates without a flash of the wrong
// mode, and switches client-side from there.
const META = {
  recruiter: {
    title: 'Naga Adarsh · SDE · Full Stack · AI/ML',
    description:
      'Naga Adarsh is a final-year B.Tech IT student in Chennai, graduating in 2027. He builds web apps and AI tools in Python and React, including a freshness model behind a published patent application.',
  },
  business: {
    title: 'Naga Adarsh · websites, apps and AI features for small business',
    description:
      'Freelance builds from Chennai: websites from ₹10,000, full-stack apps and AI features. Fixed quote within 24 hours, handover notes included, deployed on your own accounts.',
  },
};

export default function App({ initialMode }) {
  // No effect here on purpose: this value must be identical on the server
  // render and the first client render, or hydration mismatches.
  const [mode, setMode] = useState(initialMode || modeFromLocation());

  // Keep the URL, the tab title and the description in step with the mode, so a
  // business link unfurls as a business link when it is pasted into WhatsApp.
  useEffect(() => {
    const meta = META[mode] || META.recruiter;
    document.title = meta.title;
    const tag = document.querySelector('meta[name="description"]');
    if (tag) tag.setAttribute('content', meta.description);
  }, [mode]);

  // Back and forward have to move between the two pages, or the browser button
  // becomes a way to get stuck.
  useEffect(() => {
    const onPop = () => setMode(modeFromLocation());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const changeMode = (next) => {
    if (next === mode) return;
    setMode(next);
    const path = pathForMode(next);
    if (window.location.pathname !== path) {
      window.history.pushState({ mode: next }, '', path);
    }
    window.scrollTo(0, 0);
  };

  if (mode === 'business') {
    return <Business mode={mode} onMode={changeMode} />;
  }

  return (
    <div className="site">
      <a className="skip" href="#main">skip to content</a>
      <TopBar onMode={changeMode} />
      <main id="main">
        <Hero />
        <Marquee />
        <Projects />
        <CnnLab />
        <Experience />
        <Proof />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
