<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Playfair+Display&weight=700&size=42&pause=1400&color=FFFFFF&background=0A0A0A&center=true&vCenter=true&width=760&height=80&lines=VINAYAK+MAJHI.;Full-Stack+%26+DevOps.;Built+With+Memories." alt="Vinayak Majhi typing header" />

<br/>

<img src="./src/assets/characters/mj-dance.gif" width="96" alt="Pixel MJ Dancer" />
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
<img src="./src/assets/characters/sandman-laptop.gif" width="96" alt="Sandman Coding on Laptop" />
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
<img src="./src/assets/characters/sandman-book.gif" width="96" alt="Sandman Opening Book" />

<br/><br/>

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Lenis](https://img.shields.io/badge/Scroll-Lenis-0A0A0A?style=for-the-badge)
![Render](https://img.shields.io/badge/Deploy-Render%20%7C%20Vercel-46E3B7?style=for-the-badge&logo=render&logoColor=black)

<br/>

> *"Whatever I build, I tie a memory to it."*

</div>

---

## What Makes This Portfolio Different

- **Interactive Blooming Canvas (`TypeGarden`)** — Hero & Contact typography grow stems, leaves, thorns, and spring-blooming roses right on HTML5 `<canvas>`. Type anything, move your cursor, or click to spawn butterflies.
- **4 Life-Stage Themes (`See Vinayak's Life`)** — Switch between **At age of 8** *(Cream)*, **At age of 14** *(Red)*, **At age of 18** *(Pink)*, and **At age of 23** *(Black — roses wilt & butterflies fall)* powered by live CSS variables + `tg-theme` events.
- **3 Scroll Transition Modes (`Choose Your Scroll`)** — `Split from middle` (`clip-path` + letter reveal), `Horizontal slide`, `Classic overlap` (scale/fade/blur), or `Default mix` — all persisted in `localStorage`.
- **Smooth Lenis Sticky Panels** — Full-screen pinned storytelling on desktop, natural touch scrolling + hamburger overlay on mobile.
- **Data-Driven Projects & Easy Future Slots** — Projects load from `public/projects/<slug>/details.json` with theme-adaptive SVG monograms; Experience & Wins include clean open slots to grow over time.
- **Lightweight Pixel Characters (`448 KB` total)** — Custom transparent animated `.gif` sprites (`mj-dance.gif`, alternating `sandman-laptop.gif` ↔ `sandman-book.gif`) instead of heavy PNG frame folders.
- **Printable Resume Card** — Expandable modal lightbox (`Esc` to close) with dedicated `@media print` PDF export.

---

## Tech Stack

<p align="left">
  <img src="https://skillicons.dev/icons?i=js,ts,python,cpp,react,nodejs,mongodb,postgres,docker,git,github,vercel" alt="Tech Stack" />
</p>

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Styled Components, HTML5 Canvas 2D
- **Motion & Scroll:** `@studio-freight/lenis`, CSS `clip-path`, `IntersectionObserver`, custom sprite GIFs
- **Deployment:** Render Static Site (`render.yaml`) / Vercel

---

## Project Structure

```text
├── public/
│   ├── favicon.svg              # Minimal VM monogram favicon
│   └── projects/<slug>/         # details.json + adaptive logo.svg
├── render.yaml                  # Static Site deployment blueprint
└── src/
    ├── App.tsx                  # Lenis scroll engine, panel transitions & layout
    ├── index.css                # Design system, noise overlay & responsive rules
    ├── hooks/useScrollReveal.ts # IntersectionObserver reveal animations
    ├── lib/theme.ts             # 4 age-chapter palettes & CSS variable injector
    ├── components/
    │   ├── TypeGarden.tsx       # Canvas 2D blooming typography (Hero & Contact)
    │   ├── LifeMenu.tsx         # Theme switcher dropdown
    │   ├── ScrollMenu.tsx       # Scroll transition switcher dropdown
    │   ├── AboutSlider.tsx      # Photo & 3s looped video carousel
    │   ├── TechStackSection.tsx # Adaptive SVG grid + printable resume modal
    │   ├── WorkExperience.tsx   # Experience grid with open future slots
    │   ├── Wins.tsx             # Hackathon wins template slots
    │   ├── ProjectsSection.tsx  # Dynamic JSON-driven project grid
    │   └── GetInTouch.tsx       # Social icons + MJ & Sandman pixel animations
    └── assets/
        ├── about/               # Personal photos & short video clips
        ├── characters/          # Optimized transparent animated GIFs (448 KB)
        ├── logos/               # Organization logos
        └── tech/                # Local SVG tech stack icons
```

---

## Run Locally

```bash
git clone https://github.com/yourvinii/Myportfolio-vinayakmajhi.git
cd Myportfolio-vinayakmajhi
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Deploy

- **Render:** Push to GitHub → **New Blueprint** → select repo (`render.yaml` is already configured with `npm install && npm run build`, `./dist`, and SPA rewrite).
- **Vercel:** Import repo → auto-detects Vite → click **Deploy**.

---

## Credits

- **TypeGarden Canvas Effect** — Ported from *Type Garden* by **Akshat Agarwal**.
- **Layout & Scroll Inspiration** — Inspired by Aman Yatan's portfolio architecture.

---

<div align="center">

### Connect

[![GitHub](https://img.shields.io/badge/GitHub-yourvinii-181717?style=for-the-badge&logo=github)](https://github.com/yourvinii)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Vinayak%20Majhi-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/vinayak-majhi-6143aa271/)
[![X](https://img.shields.io/badge/X-@yourvinii-000000?style=for-the-badge&logo=x)](https://x.com/yourvinii)
[![Instagram](https://img.shields.io/badge/Instagram-@yourvinii-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/yourvinii/)
[![Email](https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:vinayakmajhi2002@gmail.com)

<br/>

**© 2026 VINAYAK MAJHI**

</div>
