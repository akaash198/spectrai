# SPECTRA AI v4 — Ultimate Animation Edition

A production-grade Next.js marketing website with **16 animation systems** combining x.ai's cosmic minimalism, c3.ai's enterprise depth, and 8 never-before-seen unique effects.

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript / JSX |
| Styling | Tailwind CSS + inline styles |
| 3D | Three.js (WebGL globe) |
| Fonts | Satoshi + General Sans + JetBrains Mono |
| Icons | Emoji-based (zero dependency) |

## All 16 Animation Systems

### From x.ai
1. **Floating mesh gradient orb** — conic-gradient with rotation + float + pulse
2. **Typewriter hero text** — monospace streaming with blinking cursor
3. **Magnetic buttons** — cursor-tracking with spring physics
4. **Parallax layers** — grid + ambient glows shift at different scroll speeds

### From c3.ai
5. **Horizontal scroll product cards** — snap-scroll with scan-line hover
6. **Staggered grid reveals** — cascading delays per card
7. **Animated data viz rings** — SVG progress circles on hover
8. **Stats counter glow** — color-matched text-shadow on scroll-trigger

### Unique to SPECTRA (not on any AI site)
9. **Morphing blob cursor** — shapeshifts based on element type (link/card/text/default)
10. **Konami code Matrix rain** — ↑↑↓↓←→←→BA triggers falling katakana + code chars
11. **Neural pulse spine** — glowing orbs travel down a fixed right-side rail linked to scroll
12. **Magnetic side nav dots** — fixed left dots with labels, IntersectionObserver-tracked
13. **Voice waveform visualiser** — 32-bar audio-reactive canvas in the hero
14. **Dark/Light liquid morph** — circle expands from toggle button covering the screen
15. **Live terminal** — working CLI with 6 commands (help, status, predict, agents, deploy, metrics)
16. **Draggable comparison slider** — before/after with clipPath reveal + touch support

## Project Structure

```
spectra-ai/
├── app/
│   ├── layout.tsx              # Root layout + fonts
│   ├── page.tsx                # Homepage → imports SpectraApp
│   ├── globals.css             # All keyframes + fonts + utilities
│   ├── pricing/page.tsx        # 3-tier pricing (Free/Pro/Enterprise)
│   ├── blog/page.tsx           # 6 tagged research + engineering posts
│   ├── case-studies/page.tsx   # 3 customer stories with metrics
│   └── docs/page.tsx           # API docs landing + code sample
├── components/
│   ├── SpectraApp.jsx          # Main homepage (all 16 animations)
│   └── SubPageShell.tsx        # Shared nav + footer for sub-pages
├── lib/
│   ├── hooks.ts                # useInView, useCounter, useMouse, useScroll, useTheme
│   └── tokens.ts               # Design tokens (colors, fonts)
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Homepage with all 16 animation systems |
| `/pricing` | Three-tier plans with hover effects |
| `/blog` | Blog listing with color-tagged posts |
| `/case-studies` | Enterprise success stories |
| `/docs` | Developer docs with code sample |

## Easter Eggs

- **Konami Code**: Press ↑↑↓↓←→←→BA for Matrix rain mode
- **Logo spin**: Hover the S logo for a 3D Y-axis rotation
- **Marquee pause**: Hover the trusted-by logos to freeze + glow

## Customisation

- All colours in `lib/tokens.ts`
- All hooks in `lib/hooks.ts`
- All keyframes in `app/globals.css`
- Dark/Light theme toggle built-in

---
Built as a design exercise combining x.ai + c3.ai aesthetics with 8 unique animations.
