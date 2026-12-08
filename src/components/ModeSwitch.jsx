// The mode setting itself: a two-position switch, sized like the pills it sits
// next to. It is an <a> pair rather than a button so it survives middle-click,
// "open in new tab" and being shared — a setting that cannot be linked to is
// half a setting.

const OPTIONS = [
  { id: 'recruiter', label: 'for recruiters' },
  { id: 'business', label: 'for business' },
];

export default function ModeSwitch({ mode, onChange }) {
  return (
    <nav className="mode-switch" aria-label="Who you are visiting as">
      {OPTIONS.map((opt) => {
        const on = mode === opt.id;
        return (
          <a
            key={opt.id}
            className={`mode-switch-opt${on ? ' is-on' : ''}`}
            href={opt.id === 'business' ? '/business' : '/'}
            aria-current={on ? 'page' : undefined}
            onClick={(e) => {
              // Let modified clicks open the real URL in a new tab.
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              onChange(opt.id);
            }}
          >
            {opt.label}
          </a>
        );
      })}
    </nav>
  );
}
