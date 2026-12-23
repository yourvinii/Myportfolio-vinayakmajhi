import { useEffect, useRef, useState } from 'react';
import me1 from '@/assets/about/me1.jpg';
import me2 from '@/assets/about/me2.jpg';
import me3 from '@/assets/about/me3.jpg';
import clip1 from '@/assets/about/clip1.mp4';
import clip21 from '@/assets/about/clip21.mp4';

type Slide =
  | { kind: 'img'; src: string; alt: string; pos?: string; fit?: 'cover' | 'contain-blur' }
  | { kind: 'video'; src: string; pos?: string; maxSec: number; playbackRate?: number; vivid?: boolean }
  | { kind: 'teaser'; lines: [string, string] };

const SLIDES: Slide[] = [
  { kind: 'img', src: me1, alt: 'Vinayak Majhi outdoors', pos: '42% 35%', fit: 'cover' },
  { kind: 'img', src: me2, alt: 'Vinayak Majhi mirror portrait', pos: '50% 25%', fit: 'cover' },
  { kind: 'img', src: me3, alt: 'Vinayak Majhi portrait', pos: '50% 25%', fit: 'cover' },
  { kind: 'teaser', lines: ['Want More', 'Glimpses??'] },
  { kind: 'video', src: clip1, pos: '54% 35%', maxSec: 6, playbackRate: 1 },
  { kind: 'video', src: clip21, pos: 'center center', maxSec: 1.45, playbackRate: 0.5, vivid: true },
  { kind: 'teaser', lines: ['Okay Enough,', 'Back to Code.'] },
];

function Clip({
  src,
  active,
  pos,
  maxSec,
  playbackRate = 1,
  vivid = false,
}: {
  src: string;
  active: boolean;
  pos?: string;
  maxSec: number;
  playbackRate?: number;
  vivid?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [fading, setFading] = useState(false);

  const applyRate = () => {
    const el = ref.current;
    if (el) el.playbackRate = playbackRate;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (active) {
      el.currentTime = 0;
      el.playbackRate = playbackRate;
      setFading(false);
      el.play().catch(() => {});
    } else {
      el.pause();
      el.currentTime = 0;
    }
  }, [active, playbackRate]);

  // Smooth loop: trim cleanly at `maxSec` with a soft fade near the end for slow-mo clips.
  const handleTimeUpdate = () => {
    const el = ref.current;
    if (!el) return;
    const isSlow = playbackRate < 1;
    if (isSlow && el.currentTime >= Math.max(0, maxSec - 0.25) && !fading) {
      setFading(true);
    }
    if (el.currentTime >= maxSec) {
      el.currentTime = 0;
      el.playbackRate = playbackRate;
      if (active) el.play().catch(() => {});
      if (isSlow) window.setTimeout(() => setFading(false), 60);
    }
  };

  return (
    <video
      ref={ref}
      src={src}
      loop
      muted
      playsInline
      preload="metadata"
      onLoadedMetadata={applyRate}
      onPlay={applyRate}
      onTimeUpdate={handleTimeUpdate}
      style={{
        objectPosition: pos ?? 'center center',
        opacity: fading ? 0.15 : 1,
        transition: playbackRate < 1 ? 'opacity 0.28s ease' : 'none',
        // iPhone "Vivid" photographic style grade (punchy contrast, rich saturation, lifted brightness)
        filter: vivid ? 'contrast(1.12) saturate(1.42) brightness(1.05)' : 'none',
      }}
    />
  );
}

export function AboutSlider() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((n) => (n + d + SLIDES.length) % SLIDES.length);

  return (
    <div className="about-slider">
      <div className="about-track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {SLIDES.map((s, k) => (
          <div className="about-slide" key={k} data-kind={s.kind}>
            {s.kind === 'img' && s.fit === 'contain-blur' && (
              <>
                <img className="about-bg-blur" src={s.src} alt="" aria-hidden="true" draggable={false} />
                <img className="about-fg-contain" src={s.src} alt={s.alt} draggable={false} />
              </>
            )}
            {s.kind === 'img' && s.fit !== 'contain-blur' && (
              <img
                src={s.src}
                alt={s.alt}
                draggable={false}
                style={{ objectPosition: s.pos ?? 'center 25%' }}
              />
            )}
            {s.kind === 'video' && (
              <Clip
                src={s.src}
                active={i === k}
                pos={s.pos}
                maxSec={s.maxSec}
                playbackRate={s.playbackRate}
                vivid={s.vivid}
              />
            )}
            {s.kind === 'teaser' && (
              <div className="about-teaser">
                {s.lines[0]}
                <br />
                {s.lines[1]}
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="about-arrow left"
        onClick={() => go(-1)}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        type="button"
        className="about-arrow right"
        onClick={() => go(1)}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="about-dots">
        {SLIDES.map((_, k) => (
          <button
            key={k}
            type="button"
            data-on={k === i}
            onClick={() => setI(k)}
            aria-label={`Slide ${k + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
