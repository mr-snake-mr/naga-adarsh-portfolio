// Scale-to-fit for desktop chapters.
//
// The sections are designed to be exactly one screen tall. On short viewports
// (laptops with browser chrome, Windows display scaling at 125–150%) the content
// can still outgrow that budget, so this measures each chapter and zooms its
// inner wrapper just enough to fit. It never enlarges anything, and it is a
// no-op on mobile, where natural scrolling is the right behaviour.
//
// `zoom` (not transform) is used on purpose: it scales layout as well as paint,
// so text stays crisp and line lengths reflow instead of being squeezed.

const MIN_DESKTOP = 1024;
const MIN_ZOOM = 0.7;
let frame = 0;

function px(value) {
  return parseFloat(value) || 0;
}

function fitWrap(wrap, budget) {
  if (!wrap || budget <= 0) return;
  wrap.style.zoom = '';
  // force layout so the measurement is the natural height
  const natural = wrap.getBoundingClientRect().height;
  if (!natural || natural <= budget + 1) return;

  let zoom = Math.max(MIN_ZOOM, budget / natural);
  wrap.style.zoom = String(Math.round(zoom * 1000) / 1000);

  // one correction pass: reflow changes the number of wrapped lines
  const after = wrap.getBoundingClientRect().height;
  if (after > budget + 1) {
    zoom = Math.max(MIN_ZOOM, zoom * (budget / after));
    wrap.style.zoom = String(Math.round(zoom * 1000) / 1000);
  }
}

function fit() {
  frame = 0;
  const wraps = [...document.querySelectorAll('.section > .wrap, .contact > .wrap, .hero-in')];

  if (window.innerWidth < MIN_DESKTOP) {
    wraps.forEach((wrap) => { wrap.style.zoom = ''; });
    return;
  }

  const bar = document.querySelector('.bar');
  const ticker = document.querySelector('.ticker');
  const barH = bar ? bar.getBoundingClientRect().height : 0;
  const tickerH = ticker ? ticker.getBoundingClientRect().height : 0;
  const avail = window.innerHeight - barH;

  wraps.forEach((wrap) => {
    const host = wrap.parentElement;
    const padding = px(getComputedStyle(host).paddingTop) + px(getComputedStyle(host).paddingBottom);
    let budget = avail - padding - 2;
    if (wrap.classList.contains('hero-in')) budget = avail - tickerH - 4;
    fitWrap(wrap, budget);
  });
}

export function scheduleFit() {
  if (!frame) frame = requestAnimationFrame(fit);
}

export function initFit() {
  scheduleFit();
  window.addEventListener('resize', scheduleFit, { passive: true });
  window.addEventListener('orientationchange', scheduleFit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleFit).catch(() => {});
  // late layout shifts (font swap, images) get one more pass
  setTimeout(scheduleFit, 400);
}

