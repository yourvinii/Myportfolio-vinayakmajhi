import { useEffect, useState } from 'react';
import styled from 'styled-components';
import laptopGif from '@/assets/characters/sandman-laptop.gif';
import bookGif from '@/assets/characters/sandman-book.gif';
import mjDanceGif from '@/assets/characters/mj-dance.gif';

export function GetInTouch() {
  // Sandman smoothly closes & reopens between Laptop <-> Book every ~3.2s
  const [pose, setPose] = useState<'laptop' | 'book'>('laptop');
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    let swapTimer: number | undefined;
    const interval = window.setInterval(() => {
      setClosing(true);
      swapTimer = window.setTimeout(() => {
        setPose((p) => (p === 'laptop' ? 'book' : 'laptop'));
        setClosing(false);
      }, 280);
    }, 3200);

    return () => {
      window.clearInterval(interval);
      if (swapTimer) window.clearTimeout(swapTimer);
    };
  }, []);

  return (
    <StyledWrapper>
      <div className="social-stage">
        <div className="card">
          {/* Left anchor: Instagram + Michael Jackson moonwalk / toe-stand / dab */}
          <div className="character-anchor">
            <img
              src={mjDanceGif}
              alt="Michael Jackson pixel dancer doing moonwalk, toe stand, and dab"
              className="mj-dancer"
              draggable={false}
            />
            <a
              className="social-link1"
              href="https://www.instagram.com/yourvinii/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @yourvinii"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" width="22" height="22">
                <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z" />
              </svg>
            </a>
          </div>

          <a
            className="social-link2"
            href="https://x.com/yourvinii"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter) @yourvinii"
          >
            <svg viewBox="0 0 16 16" fill="currentColor" width="20" height="20">
              <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z" />
            </svg>
          </a>

          <a
            className="social-link3"
            href="https://www.linkedin.com/in/vinayak-majhi-6143aa271/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 16 16" fill="currentColor" width="22" height="22">
              <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
            </svg>
          </a>

          <a
            className="social-link4"
            href="https://wa.me/918120550141"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <svg viewBox="0 0 16 16" fill="currentColor" width="22" height="22">
              <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
            </svg>
          </a>

          <a
            className="social-link5"
            href="mailto:vinayakmajhi2002@gmail.com"
            aria-label="Email vinayakmajhi2002@gmail.com"
          >
            <svg viewBox="0 0 16 16" fill="currentColor" width="22" height="22">
              <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757Zm3.436-.586L16 11.801V4.697l-5.803 3.546Z" />
            </svg>
          </a>

          {/* Right anchor: GitHub + Sandman alternating Laptop <-> Book (open/close animation) */}
          <div className="character-anchor">
            <img
              src={pose === 'laptop' ? laptopGif : bookGif}
              alt={pose === 'laptop' ? 'Sandman working on laptop' : 'Sandman opening spellbook'}
              className={`sandman-switch${closing ? ' closing' : ''}`}
              draggable={false}
            />
            <a
              className="social-link6"
              href="https://github.com/yourvinii"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub yourvinii"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" width="22" height="22">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  width: 100%;

  .social-stage {
    position: relative;
    padding-top: 120px;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
  }

  .card {
    position: relative;
    z-index: 2;
    display: flex;
    height: 70px;
    align-items: center;
    gap: 16px;
  }

  .character-anchor {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .mj-dancer {
    position: absolute;
    left: 50%;
    bottom: calc(100% - 4px);
    transform: translateX(-50%);
    height: 118px;
    width: auto;
    pointer-events: none;
    filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.45));
    z-index: 3;
  }

  .sandman-switch {
    position: absolute;
    left: 50%;
    bottom: calc(100% - 6px);
    height: 120px;
    width: auto;
    pointer-events: none;
    filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.45));
    z-index: 3;
    transform-origin: center bottom;
    transform: translateX(-50%) scaleX(1) scaleY(1);
    opacity: 1;
    transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease;
  }

  .sandman-switch.closing {
    transform: translateX(-50%) scaleX(0.22) scaleY(0.92);
    opacity: 0;
  }

  .card a {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 60px;
    height: 60px;
    color: var(--heading);
    text-decoration: none;
    transition: background-color 0.25s, color 0.25s;
    border-radius: 50%;
    background-color: rgba(var(--fg-rgb), 0.05);
    border: 1px solid rgba(var(--fg-rgb), 0.14);
  }

  .card a:hover {
    color: #ffffff;
    border-color: transparent;
    animation: bounce_613 0.4s linear;
  }

  .card .social-link1:hover {
    background: linear-gradient(
      45deg,
      #f09433 0%,
      #e6683c 25%,
      #dc2743 50%,
      #cc2366 75%,
      #bc1888 100%
    );
  }
  .card .social-link2:hover { background-color: #111111; }
  .card .social-link3:hover { background-color: #0077b5; }
  .card .social-link4:hover { background-color: #12a50b; }
  .card .social-link5:hover { background-color: #ea4335; }
  .card .social-link6:hover { background-color: #1f2937; }

  @keyframes bounce_613 {
    40% { transform: scale(1.36); }
    60% { transform: scale(0.84); }
    80% { transform: scale(1.16); }
    100% { transform: scale(1); }
  }

  @media (max-width: 600px) {
    .social-stage {
      padding-top: 96px;
    }
    .card {
      display: grid;
      grid-template-columns: repeat(3, 56px);
      height: auto;
      gap: 20px 18px;
      justify-content: center;
    }
    .card a {
      width: 56px;
      height: 56px;
    }
    .mj-dancer {
      height: 88px;
    }
    .sandman-switch {
      height: 88px;
      bottom: calc(100% + 72px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .sandman-switch {
      transition: none;
    }
  }
`;
