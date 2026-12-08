import { useEffect, useState } from 'react';
import ModeSwitch from './ModeSwitch';

const NAV = [
  { id: 'work', num: '01', label: 'work', href: '#work' },
  { id: 'lab', num: '02', label: 'the lab', href: '#lab' },
  { id: 'experience', num: '03', label: 'experience', href: '#experience' },
  { id: 'credentials', num: '04', label: 'credentials', href: '#credentials' },
  { id: 'contact', num: '05', label: 'contact', href: '#contact' },
];

// ?v= is a cache-buster: bump it every time public/assets/resume.pdf is replaced,
// otherwise browsers that already hold the old CV will not re-check for up to an hour.
const RESUME = { href: '/assets/resume.pdf?v=2026-10-19', download: 'Naga_Adarsh_Resume.pdf' };

export default function TopBar({ onMode }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);

  // Reading position, drawn as a printed rule filling up across the top.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Highlight the chapter the reader is inside.
  useEffect(() => {
    const ids = ['top', ...NAV.map((item) => item.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // The drawer is full-screen paper; do not let the page scroll behind it.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="bar" data-component="site-header">
      <div className="bar-in">
        <a className="brand" href="#top" aria-label="Naga Adarsh, back to top">
          <span className="brand-stamp" aria-hidden="true">na</span>
          <span className="brand-name">naga adarsh</span>
        </a>

        <nav className="bar-nav" aria-label="Primary">
          <ul>
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  className={`bar-link${active === item.id ? ' is-on' : ''}`}
                  href={item.href}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  <span className="bar-link-num" aria-hidden="true">{item.num}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="bar-actions">
          {/* The mode setting. Recruiter is the page a CV links to, so that side
              is always the default; business is one click away. */}
          <ModeSwitch mode="recruiter" onChange={onMode} />
          <a className="pill pill--cv" href={RESUME.href} download={RESUME.download}>
            cv <span aria-hidden="true">↓</span>
          </a>
          <a className="pill pill--hire" href="mailto:nagaadarsh354@gmail.com?subject=Let%27s%20work%20together">
            hire me <span aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            className="bar-menu"
            aria-expanded={open}
            aria-controls="menu-panel"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'close' : 'menu'}
          </button>
        </div>
      </div>

      <div className="bar-progress" aria-hidden="true">
        <i style={{ transform: `scaleX(${progress})` }} />
      </div>

      <div className="drawer" id="menu-panel" hidden={!open} data-component="nav-menu">
        <div className="drawer-in">
          <p className="drawer-label">index / issue 01</p>
          <ul className="drawer-list">
            {NAV.map((item) => (
              <li key={item.id}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  <span aria-hidden="true">{item.num}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="drawer-foot">
            {/* The bar hides the mode switch under 700px so it cannot overflow a
                phone. This is therefore the only way into business mode on
                mobile, which means it has to look like a destination and not
                like footer small print. */}
            <a
              className="pill pill--biz"
              href="/business"
              onClick={(e) => { e.preventDefault(); setOpen(false); onMode('business'); }}
            >
              need something built? business view <span aria-hidden="true">→</span>
            </a>
            <a className="pill pill--hire" href={RESUME.href} download={RESUME.download}>
              download cv <span aria-hidden="true">↓</span>
            </a>
            <a className="drawer-mail" href="mailto:nagaadarsh354@gmail.com">
              nagaadarsh354@gmail.com
            </a>
            <p className="drawer-note">chennai, india · open to sde, full-stack and ai/ml roles</p>
          </div>
        </div>
      </div>
    </header>
  );
}


