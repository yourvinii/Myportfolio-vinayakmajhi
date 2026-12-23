export type LifeTheme = {
  label: string;
  note: string;
  /** [bg, flower, stem & leaf, flower line, text] */
  p: [string, string, string, string, string];
};

// Vinayak's 4 age chapters (now 23) — Aman Yatan's exact 4-mood palette architecture.
// Text is always dark on light backgrounds, and white on dark (red chapter keeps white headings).
export const CHAPTERS: LifeTheme[] = [
  {
    label: 'At age of 8',
    note: 'Best days — zero stress',
    p: ['#F3EEE4', '#FF3B1F', '#1C2B8F', '#FFD2C4', '#111111'],
  },
  {
    label: 'At age of 14',
    note: 'Quiet, shy kid phase',
    p: ['#FF1400', '#FFF1E0', '#0B0B0B', '#FF1400', '#000000'],
  },
  {
    label: 'At age of 18',
    note: 'New school — glow up',
    p: ['#FAD4D8', '#C8102E', '#274690', '#FFE3E6', '#1A1A1A'],
  },
  {
    label: 'At age of 23',
    note: 'The grind & struggle',
    p: ['#000000', '#8C8C8C', '#4A4A4A', '#000000', '#FFFFFF'],
  },
];

const rgb = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',');

export function applyTheme(index: number) {
  const safeIdx = Math.max(0, Math.min(CHAPTERS.length - 1, index));
  const [bg, , , , text] = CHAPTERS[safeIdx].p;
  const s = document.documentElement.style;
  const isRed = safeIdx === 1;

  s.setProperty('--bg-primary', bg);
  s.setProperty('--bg-secondary', `color-mix(in srgb, ${bg} 92%, ${text})`);
  s.setProperty('--text-primary', text);
  s.setProperty('--heading', isRed ? '#FFFFFF' : text);
  s.setProperty('--on-red', isRed ? '1' : '0');
  s.setProperty('--text-secondary', `color-mix(in srgb, ${text} 62%, ${bg})`);
  s.setProperty('--fg-rgb', rgb(text));
  s.setProperty('--bg-rgb', rgb(bg));
  s.setProperty('--border', `rgba(${rgb(text)}, 0.14)`);
  s.setProperty('--accent-light', `rgba(${rgb(text)}, 0.9)`);
  s.setProperty('--accent-base', `rgba(${rgb(text)}, 0.7)`);

  window.dispatchEvent(new CustomEvent('tg-theme', { detail: safeIdx }));
}
