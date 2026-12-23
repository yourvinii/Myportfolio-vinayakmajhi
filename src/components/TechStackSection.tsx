import { useEffect, useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { CHAPTERS } from '@/lib/theme';

import jsIcon from '@/assets/tech/javascript.svg';
import pythonIcon from '@/assets/tech/python.svg';
import cppIcon from '@/assets/tech/cplusplus.svg';
import reactIcon from '@/assets/tech/react-dark.svg';
import nodeIcon from '@/assets/tech/nodejs.svg';
import mongoIcon from '@/assets/tech/mongodb.svg';
import pgIcon from '@/assets/tech/postgresql.svg';
import gitIcon from '@/assets/tech/git.svg';
import githubIcon from '@/assets/tech/github-dark.svg';
import dockerIcon from '@/assets/tech/docker.svg';
import vercelIcon from '@/assets/tech/vercel.svg';
import renderIcon from '@/assets/tech/render.svg';

type TechItem = {
  name: string;
  icon: string;
  link: string;
  invertOn?: 'light' | 'dark';
};

type TechCategory = {
  title: string;
  items: TechItem[];
};

const TECH_CATEGORIES: TechCategory[] = [
  {
    title: 'Languages',
    items: [
      { name: 'JavaScript', icon: jsIcon, link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
      { name: 'Python', icon: pythonIcon, link: 'https://docs.python.org/3/' },
      { name: 'C++', icon: cppIcon, link: 'https://en.cppreference.com/w/' },
    ],
  },
  {
    title: 'Full-Stack',
    items: [
      { name: 'React', icon: reactIcon, link: 'https://react.dev/' },
      { name: 'Node.js', icon: nodeIcon, link: 'https://nodejs.org/docs/' },
      { name: 'MongoDB', icon: mongoIcon, link: 'https://www.mongodb.com/docs/' },
      { name: 'PostgreSQL', icon: pgIcon, link: 'https://www.postgresql.org/docs/' },
    ],
  },
  {
    title: 'DevOps & Tools',
    items: [
      { name: 'Git', icon: gitIcon, link: 'https://git-scm.com/doc' },
      { name: 'GitHub', icon: githubIcon, link: 'https://docs.github.com/', invertOn: 'light' },
      { name: 'Docker', icon: dockerIcon, link: 'https://docs.docker.com/' },
      { name: 'Vercel', icon: vercelIcon, link: 'https://vercel.com/docs', invertOn: 'light' },
      { name: 'Render', icon: renderIcon, link: 'https://render.com/docs', invertOn: 'dark' },
    ],
  },
];

function ResumeSheet() {
  return (
    <div className="resume-sheet">
      <div className="resume-head">
        <div>
          <h3>Vinayak Majhi</h3>
          <p className="resume-role">Full-Stack Developer &amp; DevOps · Bangalore</p>
        </div>
        <div className="resume-contact">
          <span>vinayakmajhi2002@gmail.com</span>
          <span>github.com/yourvinii</span>
        </div>
      </div>

      <div className="resume-block">
        <h4>Experience</h4>
        <div className="resume-row">
          <strong>Python &amp; ML Intern</strong>
          <span>Robotronix, Indore</span>
        </div>
        <p className="resume-desc">
          Built Python workflows and applied machine learning scripts during internship training.
        </p>
      </div>

      <div className="resume-block">
        <h4>Hackathons &amp; Builds</h4>
        <p className="resume-desc">
          Competed in multiple hackathons shipping end-to-end prototypes — including PhishShield,
          Micro-Civic, LandWatch, and CivicSaathi AI.
        </p>
      </div>

      <div className="resume-block">
        <h4>Core Stack</h4>
        <p className="resume-desc">
          JavaScript · TypeScript · Python · C++ · React · Tailwind · Node.js · Express · MongoDB ·
          PostgreSQL · Supabase · Docker · Git · GitHub · Linux · Vercel · Render
        </p>
      </div>
    </div>
  );
}

export function TechStackSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isLightBg, setIsLightBg] = useState(false);

  useScrollReveal();

  useEffect(() => {
    const onTheme = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      // Red page (idx 1) keeps white headings, so treat only Cream (0) & Pink (2) as light for icons
      setIsLightBg(CHAPTERS[idx].p[4] !== '#FFFFFF' && idx !== 1);
    };
    window.addEventListener('tg-theme', onTheme);
    return () => window.removeEventListener('tg-theme', onTheme);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen]);

  const shouldInvert = (item: TechItem) =>
    (item.invertOn === 'light' && isLightBg) || (item.invertOn === 'dark' && !isLightBg);

  return (
    <section
      id="techstack"
      className="stack-panel techstack"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="container techstack-inner">
        <h2 className="reveal techstack-title">TECH STACK</h2>

        <div className="techstack-grid reveal stagger-1">
          {/* LEFT: standalone SVG icons */}
          <div className="techstack-categories">
            {TECH_CATEGORIES.map((category) => (
              <div key={category.title} className="techstack-category">
                <div className="techstack-category-head">
                  <h3 className="techstack-category-title">{category.title}</h3>
                </div>
                <div className="tech-logo-grid">
                  {category.items.map((item) => (
                    <a
                      key={item.name}
                      className="tech-logo-item"
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={item.name}
                      aria-label={`Learn more about ${item.name}`}
                    >
                      <img
                        className="tech-logo-img"
                        src={item.icon}
                        alt={item.name}
                        loading="lazy"
                        draggable={false}
                        data-invert={shouldInvert(item)}
                      />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: clean resume card (expandable + printable) */}
          <div className="techstack-resume reveal stagger-2">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="techstack-resume-btn"
              aria-label="Expand resume"
            >
              <ResumeSheet />
            </button>

            <div className="techstack-resume-foot">
              <span className="resume-foot-label">My resume</span>
              <div className="resume-actions">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="techstack-expand"
                  title="Print or save PDF"
                  aria-label="Print or save resume as PDF"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 3v12" />
                    <polyline points="7 11 12 16 17 11" />
                    <path d="M4 20h16" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="techstack-expand"
                  title="Expand resume"
                  aria-label="Expand resume"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div className="techstack-lightbox" onClick={() => setLightboxOpen(false)}>
          <button
            type="button"
            className="techstack-close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close resume preview"
          >
            &times;
          </button>
          <div className="resume-modal-wrap" onClick={(e) => e.stopPropagation()}>
            <ResumeSheet />
          </div>
        </div>
      )}
    </section>
  );
}
