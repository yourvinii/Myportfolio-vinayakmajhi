import { useEffect, useRef, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { TypeGarden } from '@/components/TypeGarden';
import { LifeMenu } from '@/components/LifeMenu';
import { ScrollMenu, type ScrollStyle } from '@/components/ScrollMenu';
import { AboutSlider } from '@/components/AboutSlider';
import { TechStackSection } from '@/components/TechStackSection';
import { WorkExperience } from '@/components/WorkExperience';
import { Wins } from '@/components/Wins';
import { ProjectsSection } from '@/components/ProjectsSection';
import { GetInTouch } from '@/components/GetInTouch';

// Each page stays fully on screen for HOLD extra screens of scrolling before the next transition starts.
const HOLD = 0.5;

const MODES: Record<ScrollStyle, string[]> = {
  mix: ['', 'split', 'horizontal', 'old', 'old', 'old', 'split'],
  horizontal: ['', ...Array(6).fill('horizontal')],
  split: ['', ...Array(6).fill('split')],
  classic: ['', ...Array(6).fill('old')],
};

const PANEL_LABELS: Record<string, string> = {
  about: 'About',
  techstack: 'Tech Stack',
  work: 'Experience',
  wins: 'Wins',
  projects: 'Projects',
  contact: 'Get in Touch',
};

const readSavedStyle = (): ScrollStyle => {
  try {
    const saved = localStorage.getItem('vm-scrollStyle') as ScrollStyle | null;
    return saved && saved in MODES ? saved : 'mix';
  } catch {
    return 'mix';
  }
};

function App() {
  useScrollReveal();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollStyle, setScrollStyle] = useState<ScrollStyle>(readSavedStyle);
  const styleRef = useRef(scrollStyle);
  const refreshRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    styleRef.current = scrollStyle;
    try {
      localStorage.setItem('vm-scrollStyle', scrollStyle);
    } catch {
      // Ignore storage errors in restricted browsers
    }
    refreshRef.current?.();
  }, [scrollStyle]);

  // Remember scroll positions before navbar jumps so the mobile menu Back button can return.
  const backStack = useRef<number[]>([]);
  const [canBack, setCanBack] = useState(false);
  const goBack = () => {
    const y = backStack.current.pop();
    setCanBack(backStack.current.length > 0);
    if (y != null) window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const navigateTo = (selector: string) => {
    backStack.current.push(window.scrollY);
    setCanBack(true);
    setMenuOpen(false);
    setTimeout(() => {
      const panels = Array.from(document.querySelectorAll('.stack-panel'));
      const idx =
        selector === 'top' ? 0 : panels.indexOf(document.querySelector(selector) as Element);
      if (window.matchMedia('(min-width: 769px)').matches && idx >= 0) {
        window.scrollTo({ top: idx * window.innerHeight * (1 + HOLD), behavior: 'smooth' });
      } else if (selector === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 200);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const lenis = new Lenis({
      duration: isMobile ? 1 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !isMobile,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const desktop = window.matchMedia('(min-width: 769px)');
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    const panels = Array.from(document.querySelectorAll<HTMLElement>('.stack-panel'));

    const covers = panels.map((p, k) => {
      if (k === 0) return null;
      const cover = document.createElement('div');
      cover.className = 'panel-cover';
      cover.setAttribute('aria-hidden', 'true');
      const label = PANEL_LABELS[p.id] || '';
      cover.innerHTML = `<span class="pc-text">${[...label]
        .map((c) => `<span class="pc-char">${c === ' ' ? '&nbsp;' : c}</span>`)
        .join('')}</span>`;
      p.appendChild(cover);
      return cover;
    });

    const contentOf = (p: HTMLElement) =>
      Array.from(p.querySelectorAll<HTMLElement>('.container, .hero-content, nav, canvas, section:not(.stack-panel)'));
    const fx = panels.map(() => false);

    const clearFx = (k: number) => {
      if (!fx[k]) return;
      contentOf(panels[k]).forEach((el) => {
        el.style.transform = '';
        el.style.opacity = '';
        el.style.filter = '';
      });
      fx[k] = false;
    };

    const applyFx = (k: number, scale: number, opacity: number, blur: number) => {
      contentOf(panels[k]).forEach((el) => {
        el.style.transform = `scale(${scale})`;
        el.style.opacity = String(opacity);
        el.style.filter = blur > 0.1 ? `blur(${blur}px)` : '';
      });
      fx[k] = true;
    };

    const update = (scroll: number) => {
      const vh = window.innerHeight;
      const step = vh * (1 + HOLD);
      const MODE = MODES[styleRef.current];
      const on = desktop.matches;

      panels.forEach((p, k) => {
        const cover = covers[k];
        if (cover) cover.style.display = 'none';

        if (!on) {
          p.style.visibility = '';
          p.style.transform = '';
          p.style.clipPath = '';
          clearFx(k);
          return;
        }

        const pe = k > 0 ? clamp01((scroll - (k * step - vh)) / vh) : 1;
        const px = k < panels.length - 1 ? clamp01((scroll - ((k + 1) * step - vh)) / vh) : 0;
        let visibility = '';
        let transform = '';
        let clip = '';

        if (k > 0 && MODE[k] === 'split') {
          if (pe < 0.02) {
            visibility = 'hidden';
            clip = 'inset(50% 0)';
          } else if (pe < 1) {
            visibility = 'visible';
            transform = `translateY(${scroll - k * step}px)`;
            clip = `inset(${(1 - (0.08 + 0.92 * ((pe - 0.02) / 0.98))) * 50}% 0)`;
            if (cover) {
              cover.style.display = 'grid';
              cover.style.opacity = String(1 - clamp01((pe - 0.3) / 0.55));
              cover.querySelectorAll<HTMLElement>('.pc-char').forEach((c, i) => {
                const t = clamp01((pe - 0.04 - i * 0.05) / 0.25);
                c.style.opacity = String(t);
                c.style.transform = `translateY(${(1 - t) * 50}px)`;
              });
            }
          }
        }

        if (k > 0 && MODE[k] === 'horizontal' && pe > 0 && pe < 1) {
          transform = `translate(${(1 - pe) * 100}%, ${scroll - k * step}px)`;
        }
        if (MODE[k + 1] === 'horizontal' && px > 0) {
          transform = `translateX(${-px * 100}%)`;
        }

        p.style.visibility = visibility;
        p.style.transform = transform;
        p.style.clipPath = clip;

        if (k > 0 && MODE[k] === 'old' && pe > 0 && pe < 1) {
          applyFx(k, 0.9 + 0.1 * pe, Math.min(1, pe * 1.5), (1 - pe) * 15);
        } else if (MODE[k + 1] === 'old' && px > 0) {
          applyFx(k, 1 + 0.05 * px, Math.max(0, 1 - px * 1.2), px * 15);
        } else {
          clearFx(k);
        }
      });
    };

    const layout = () =>
      panels.forEach((p, k) => {
        p.style.marginBottom =
          desktop.matches && k < panels.length - 1 ? `${HOLD * window.innerHeight}px` : '';
      });

    layout();
    refreshRef.current = () => update(window.scrollY);
    const onResize = () => {
      layout();
      update(window.scrollY);
    };
    window.addEventListener('resize', onResize);
    lenis.on('scroll', ({ scroll }: { scroll: number }) => update(scroll));
    update(window.scrollY);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.removeEventListener('resize', onResize);
      covers.forEach((c) => c?.remove());
      refreshRef.current = null;
    };
  }, []);

  return (
    <>
      <div className="noise" />

      {/* Mobile full-screen menu overlay */}
      <div className={`nav-mobile-menu${menuOpen ? ' open' : ''}`}>
        <button
          type="button"
          className="menu-back"
          onClick={() => {
            setMenuOpen(false);
            if (canBack) goBack();
          }}
        >
          ‹ Back
        </button>
        <button type="button" onClick={() => navigateTo('top')}>HOME</button>
        <button type="button" onClick={() => navigateTo('#about')}>WHOAMI</button>
        <button type="button" onClick={() => navigateTo('#techstack')}>TECHSTACK</button>
        <button type="button" onClick={() => navigateTo('#wins')}>WINS</button>
        <button type="button" onClick={() => navigateTo('#projects')}>PROJECTS</button>
        <button type="button" onClick={() => navigateTo('#contact')}>TALK</button>
        <LifeMenu inline onPick={() => navigateTo('top')} />
      </div>

      <div className="stack-container">
        {/* 1. Hero Sticky Panel with TypeGarden */}
        <div className="stack-panel hero">
          <TypeGarden />

          <nav
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: 'clamp(16px, 4vw, 40px) 0',
              position: 'absolute',
              top: 0,
              left: '6%',
              right: '6%',
              zIndex: 160,
              textTransform: 'uppercase',
              fontSize: '14px',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  color: 'var(--heading)',
                  fontSize: 'clamp(13px, 2vw, 16px)',
                }}
              >
                VINAYAK©
              </div>
            </div>

            <div
              className="nav-desktop-links"
              style={{ display: 'flex', gap: 'clamp(14px, 2vw, 40px)', fontWeight: 500 }}
            >
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="link-underline"
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 'inherit',
                  fontFamily: 'Inter',
                  textTransform: 'inherit',
                }}
              >
                HOME?
              </button>
              <button
                type="button"
                onClick={() => navigateTo('#about')}
                className="link-underline"
                style={{ background: 'none', border: 'none', fontSize: 'inherit', fontFamily: 'Inter', textTransform: 'inherit' }}
              >
                WHOAMI?
              </button>
              <button
                type="button"
                onClick={() => navigateTo('#techstack')}
                className="link-underline"
                style={{ background: 'none', border: 'none', fontSize: 'inherit', fontFamily: 'Inter', textTransform: 'inherit' }}
              >
                TECHSTACK?
              </button>
              <button
                type="button"
                onClick={() => navigateTo('#wins')}
                className="link-underline"
                style={{ background: 'none', border: 'none', fontSize: 'inherit', fontFamily: 'Inter', textTransform: 'inherit' }}
              >
                WINS?
              </button>
              <button
                type="button"
                onClick={() => navigateTo('#projects')}
                className="link-underline"
                style={{ background: 'none', border: 'none', fontSize: 'inherit', fontFamily: 'Inter', textTransform: 'inherit' }}
              >
                PROJECTS?
              </button>
              <button
                type="button"
                onClick={() => navigateTo('#contact')}
                className="link-underline"
                style={{ background: 'none', border: 'none', fontSize: 'inherit', fontFamily: 'Inter', textTransform: 'inherit' }}
              >
                TALK?
              </button>
              <LifeMenu />
              <ScrollMenu value={scrollStyle} onChange={setScrollStyle} />
            </div>

            <button
              type="button"
              className={`nav-hamburger${menuOpen ? ' open' : ''}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </nav>
        </div>

        {/* 2. About Sticky Panel */}
        <div id="about" className="stack-panel about" style={{ backgroundColor: 'var(--bg-primary)' }}>
          <div
            className="container"
            style={{
              paddingTop: 'clamp(56px, 9vh, 88px)',
              paddingBottom: 'clamp(24px, 5vh, 64px)',
              flex: 1,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div className="about-grid" style={{ width: '100%' }}>
              <div style={{ gridColumn: 'span 6' }}>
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
                    About
                  </h2>
                </div>
                <div className="about-copy">
                  <div className="reveal stagger-1">
                    <div className="about-iam">I&rsquo;m</div>
                    <p>Full-Stack Developer &amp; DevOps Engineer based in Bangalore.</p>
                  </div>
                  <p className="reveal stagger-2">
                    Whatever I build, I tie a memory to it &mdash; so every project feels like a
                    chapter, not just code pushed to GitHub.
                  </p>
                  <p className="reveal stagger-3">
                    Interned in Python &amp; ML at Robotronix, Indore, built across 60+ repos, and
                    shipped prototypes in hackathons. Still learning, still building.
                  </p>
                </div>
              </div>

              <div style={{ gridColumn: 'span 1' }} />

              <div style={{ gridColumn: 'span 5' }}>
                <div className="reveal slide-right">
                  <AboutSlider />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Tech Stack & Resume Sticky Panel */}
        <TechStackSection />

        {/* 4. Work Experience Sticky Panel */}
        <WorkExperience />

        {/* 5. Wins & Achievements Sticky Panel */}
        <Wins />

        {/* 6. Projects Sticky Panel */}
        <ProjectsSection />

        {/* 7. Contact / Footer Sticky Panel */}
        <div
          id="contact"
          className="stack-panel stunning"
          style={{
            backgroundColor: 'var(--bg-primary)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'var(--spacing-24)',
            }}
          >
            <div className="contact-garden" aria-label="Get in touch">
              <TypeGarden text="GET IN TOUCH" hero={false} />
            </div>

            <div className="reveal active" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <GetInTouch />
            </div>

            <div
              className="reveal active"
              style={{
                marginTop: 'var(--spacing-16)',
                color: 'var(--text-secondary)',
                fontSize: '14px',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                textAlign: 'center',
                width: '100%',
              }}
            >
              © {new Date().getFullYear()} VINAYAK MAJHI. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
