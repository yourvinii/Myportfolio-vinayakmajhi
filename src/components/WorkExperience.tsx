import { useEffect, useState } from 'react';
import { CHAPTERS } from '@/lib/theme';
import robotronixLogo from '@/assets/logos/robotronix.svg';

type Job = {
  name: string;
  role: string;
  location?: string;
  logo?: string;
  linkedin?: string;
  /** Keep true for white SVG monograms so they invert cleanly on light themes. */
  adaptive?: boolean;
  /** Set true for open placeholder slots waiting to be filled later. */
  placeholder?: boolean;
};

// To add a new role: copy one entry below, drop the logo into src/assets/logos/, and fill in the fields.
const JOBS: Job[] = [
  {
    name: 'Robotronix',
    role: 'Python & ML Intern',
    location: 'Indore',
    logo: robotronixLogo,
    adaptive: true,
    linkedin: '',
  },
  {
    name: 'Next Company',
    role: 'Role goes here · Add when ready',
    placeholder: true,
  },
  {
    name: 'Open Slot',
    role: 'Future role / freelance work',
    placeholder: true,
  },
];

export function WorkExperience() {
  const [lightBg, setLightBg] = useState(false);

  useEffect(() => {
    const onTheme = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      setLightBg(CHAPTERS[idx].p[4] !== '#FFFFFF' && idx !== 1);
    };
    window.addEventListener('tg-theme', onTheme);
    return () => window.removeEventListener('tg-theme', onTheme);
  }, []);

  return (
    <div id="work" className="stack-panel services" style={{ backgroundColor: 'var(--bg-primary)' }}>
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
            Work Experience
          </h2>
        </div>

        <div className="work-grid">
          {JOBS.map((j, i) => (
            <div
              key={`${j.name}-${i}`}
              className={`work-card reveal stagger-${(i % 3) + 1}${j.placeholder ? ' work-card-empty' : ''}`}
            >
              <div className="work-logo">
                {j.placeholder ? (
                  <div className="slot-plus" aria-hidden="true">+</div>
                ) : (
                  <img
                    src={j.logo}
                    alt={`${j.name} logo`}
                    data-flip={j.adaptive && lightBg}
                    draggable={false}
                  />
                )}
              </div>
              <div className="work-name">{j.name}</div>
              <div className="work-role">
                {j.role}
                {j.location ? ` · ${j.location}` : ''}
              </div>
              {j.linkedin ? (
                <a
                  href={j.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-link"
                  aria-label={`${j.name} on LinkedIn`}
                >
                  <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor">
                    <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
                  </svg>
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
