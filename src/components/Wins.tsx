type WinEntry = {
  /** Import photo from '@/assets/wins/win1.jpg' and pass it here when ready. */
  img?: string;
  place: string;
  name: string;
  project?: string;
  template?: boolean;
};

const ORD: Record<string, string> = {
  'First Position': '1st',
  'Second Position': '2nd',
  'Third Position': '3rd',
};

/**
 * How to add a real win later:
 * 1. Drop photo into src/assets/wins/win1.jpg
 * 2. Import it at the top: import win1 from '@/assets/wins/win1.jpg';
 * 3. Add/replace an entry below with { img: win1, place: 'First Position', name: 'College / Org, City', project: 'https://...' }
 */
const WINS: WinEntry[] = [
  {
    place: 'First Position',
    name: 'XYZ Technology, City',
    project: '',
    template: true,
  },
  {
    place: 'Second Position',
    name: 'Next Hackathon Slot',
    project: '',
    template: true,
  },
  {
    place: 'Third Position',
    name: 'Reserved for Future Wins',
    project: '',
    template: true,
  },
];

export function Wins() {
  return (
    <div id="wins" className="stack-panel wins" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div
        className="container"
        style={{
          paddingTop: 'clamp(48px, 7vw, 88px)',
          paddingBottom: 'clamp(32px, 5vw, 64px)',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div className="reveal">
          <h2
            style={{
              fontSize: 'var(--sec-title)',
              textTransform: 'uppercase',
              letterSpacing: '-0.04em',
              margin: '0 0 clamp(14px, 3vh, 32px) 0',
              lineHeight: 0.9,
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 900,
            }}
          >
            Wins &amp; Achievements
          </h2>
        </div>

        <div className="wins-grid">
          {WINS.map((w, i) => (
            <div key={i} className={`win-card reveal stagger-${(i % 3) + 1}${w.template ? ' win-card-template' : ''}`}>
              <div className="win-photo">
                {w.img ? (
                  <>
                    <img className="bg" src={w.img} alt="" aria-hidden="true" />
                    <img className="fg" src={w.img} alt={`${w.place} - ${w.name}`} loading="lazy" />
                  </>
                ) : (
                  <div className="win-photo-empty">
                    <span className="win-photo-hint">Drop photo in src/assets/wins/</span>
                  </div>
                )}
                {w.template && <span className="win-badge">Template Slot #{i + 1}</span>}
              </div>

              <div className="win-body">
                <div className="win-eyebrow">Hackathon Wins</div>
                <div className="win-name">
                  <span className="win-place">#{ORD[w.place] ?? w.place}</span> · {w.name}
                </div>
                {w.project ? (
                  <a
                    className="win-project"
                    href={w.project}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Project <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="win-project win-project-muted">Coming soon</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
