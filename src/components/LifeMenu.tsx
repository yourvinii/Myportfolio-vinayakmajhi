import { useEffect, useRef, useState } from 'react';
import { CHAPTERS, applyTheme } from '@/lib/theme';

// "See Vinayak's Life" navbar dropdown; `inline` renders the list flat inside the mobile menu.
export function LifeMenu({ inline = false, onPick }: { inline?: boolean; onPick?: () => void }) {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(-1);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('pointerdown', close);
    return () => window.removeEventListener('pointerdown', close);
  }, []);

  // Return to the hero after picking an age so the type-and-bloom intro replays in the new palette.
  const pick = (i: number) => {
    applyTheme(i);
    setSel(i);
    setOpen(false);
    if (onPick) onPick();
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const items = CHAPTERS.map((c, i) => (
    <button
      key={c.label}
      type="button"
      onClick={() => pick(i)}
      className="life-item"
      data-on={sel === i}
      title={c.note}
    >
      <span className="life-dot" style={{ background: c.p[0] }}>
        <span style={{ background: c.p[1] }} />
      </span>
      <span>
        <b>{i + 1}</b>
        {c.label}
      </span>
    </button>
  ));

  if (inline) {
    return (
      <div ref={box} className="life-inline">
        <button
          type="button"
          className="life-inline-trigger"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          See Vinayak&apos;s Life <span className="life-caret" data-open={open}>▾</span>
        </button>
        {open && <div className="life-inline-list">{items}</div>}
      </div>
    );
  }

  return (
    <div ref={box} className="life-menu" onPointerDown={(e) => e.stopPropagation()}>
      <button
        type="button"
        className="link-underline life-trigger"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        SEE VINAYAK&apos;S LIFE <span className="life-caret" data-open={open}>▾</span>
      </button>
      {open && <div className="life-pop">{items}</div>}
    </div>
  );
}
