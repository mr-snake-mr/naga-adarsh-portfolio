// Shared primitives for the overprint system.
//
// PosterHead is the chapter masthead: a numbered slug, a display title with a
// misregistered ghost set from the same string (so the two can never drift),
// and a serif note that sits off to the side like a caption on a print.

export function PosterHead({ id, num, kicker, title, note, tone = 'ink' }) {
  return (
    <header className={`poster-head poster-head--${tone}`}>
      <p className="poster-slug">
        <span className="poster-num" aria-hidden="true">{num}</span>
        <span className="poster-kicker">{kicker}</span>
      </p>
      <h2 className="poster-title" id={id} data-ghost={title}>
        {title}
      </h2>
      {note && <p className="poster-note">{note}</p>}
    </header>
  );
}

export function IconLink({ href, label, children, text, tone }) {
  const cls = `icon-link${text ? ' icon-link--text' : ''}${tone ? ` icon-link--${tone}` : ''}`;
  return (
    <a className={cls} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
