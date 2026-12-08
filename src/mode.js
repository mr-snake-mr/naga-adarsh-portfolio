// Site mode: the portfolio serves two audiences from one codebase.
//
// A recruiter wants evidence of skill and a CV. A business owner wants to know
// what can be bought, at what price, and how fast. Same person, different job to
// be done — so the two are separate pages, not one page with extra sections.
//
// The URL is the source of truth. No localStorage redirect: landing on / must
// always show the recruiter page, because that is the link on the CV and on
// LinkedIn, and a remembered preference that silently redirects it is a way to
// lose a recruiter in the first 300ms.

export const MODES = {
  recruiter: { id: 'recruiter', path: '/', label: 'for recruiters' },
  business: { id: 'business', path: '/business', label: 'for business' },
};

// Read once, at first render, so the client's initial tree matches the markup
// that scripts/prerender.mjs baked into this route. Hydration only stays quiet
// if both sides agree on mode before any effect runs.
export function modeFromLocation() {
  if (typeof window === 'undefined') return 'recruiter';

  const path = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  if (path === '/business') return 'business';

  // ?mode=business still works, for links already in the wild and for local
  // testing without a route rewrite.
  const q = new URLSearchParams(window.location.search).get('mode');
  if (q === 'business') return 'business';

  return 'recruiter';
}

export function pathForMode(mode) {
  return mode === 'business' ? MODES.business.path : MODES.recruiter.path;
}
