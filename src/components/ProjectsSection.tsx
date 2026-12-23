import { useEffect, useState } from 'react';
import { CHAPTERS } from '@/lib/theme';

// Each project lives in public/projects/<slug>/ (logo.svg + details.json: title, description, live, caseStudy).
const PROJECTS = [
  { slug: 'phishshield', logo: 'logo.svg', adaptive: true },
  { slug: 'micro-civic', logo: 'logo.svg', adaptive: true },
  { slug: 'landwatch', logo: 'logo.svg', adaptive: true },
  { slug: 'civicsaathi', logo: 'logo.svg', adaptive: true },
];

type Details = {
  title: string;
  description: string;
  live: string;
  caseStudy: string;
};

export function ProjectsSection() {
  const [data, setData] = useState<Record<string, Details>>({});
  const [lightBg, setLightBg] = useState(false);

  useEffect(() => {
    PROJECTS.forEach((p) =>
      fetch(`/projects/${p.slug}/details.json`)
        .then((r) => r.json())
        .then((d: Details) => setData((prev) => ({ ...prev, [p.slug]: d })))
        .catch(() => {})
    );

    const onTheme = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      setLightBg(CHAPTERS[idx].p[4] !== '#FFFFFF' && idx !== 1);
    };
    window.addEventListener('tg-theme', onTheme);
    return () => window.removeEventListener('tg-theme', onTheme);
  }, []);

  return (
    <div id="projects" className="stack-panel projects" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div
        className="container"
        style={{
          padding: 'clamp(56px, 9vh, 96px) 6%',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          position: 'relative',
          zIndex: 5,
          justifyContent: 'center',
        }}
      >
        <div className="reveal active" style={{ marginBottom: 'clamp(16px, 3vh, 40px)', position: 'relative', zIndex: 5 }}>
          <h2
            style={{
              fontSize: 'var(--sec-title)',
              textTransform: 'uppercase',
              letterSpacing: '-0.04em',
              margin: 0,
              lineHeight: 0.9,
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 900,
            }}
          >
            PROJECTS
          </h2>
        </div>

        <div className="proj-grid">
          {PROJECTS.map((p) => {
            const d = data[p.slug];
            if (!d) return <div key={p.slug} className="proj-item" />;
            return (
              <div key={p.slug} className="proj-item">
                <img
                  className="proj-logo"
                  data-flip={p.adaptive && lightBg}
                  src={`/projects/${p.slug}/${p.logo}`}
                  alt={`${d.title} logo`}
                  draggable={false}
                />
                <h3 className="proj-title">{d.title}</h3>
                <p className="proj-desc">{d.description}</p>
                <div className="proj-links">
                  {d.live && (
                    <a href={d.live} target="_blank" rel="noopener noreferrer">
                      Live Link
                    </a>
                  )}
                  {d.caseStudy && (
                    <a href={d.caseStudy} target="_blank" rel="noopener noreferrer">
                      GitHub Repo
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
