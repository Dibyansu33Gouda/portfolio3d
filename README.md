# Portfolio3D

A five-page personal portfolio: real routes, one shared design system, one signature 3D moment on Home.

Stack: React + Vite + TypeScript, Tailwind CSS v4, React Router, Framer Motion, React Three Fiber (Three.js).

## Setup

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

## Structure

```
src/
  components/
    CrystalScene.tsx   3D hero centerpiece (lazy-loaded, Home only)
    Header.tsx         shared nav, active-page indicator
    Footer.tsx          shared footer + social links
    Layout.tsx          page-transition wrapper (Framer Motion AnimatePresence)
    Reveal.tsx           scroll-reveal wrapper, reused across pages
  pages/
    Home.tsx / About.tsx / Skills.tsx / Projects.tsx / Contact.tsx
  data/
    projects.ts         edit this — your real projects
    skills.ts            edit this — your real skill tiers
  index.css             design tokens (colors, fonts) via @theme
```

## What to edit first

1. **`src/data/projects.ts`** and **`src/data/skills.ts`** — swap in real content. These are typed, so TypeScript will flag anything you break.
2. **Social links** — `Header.tsx`, `Footer.tsx`, and `Contact.tsx` have placeholder LinkedIn/email links (`href="#"` or `mailto:you@example.com`). Search for those and swap in real URLs.
3. **`Contact.tsx` form** — the submit handler is a stub (`setSent(true)` with no network call). Wire it to Formspree, EmailJS, or your own backend before deploying, or it'll silently "succeed" without sending anything.
4. **Hero copy in `Home.tsx`** — the intro paragraph and stat strip are placeholder. Replace with your real numbers.

## Design tokens

Everything lives in `src/index.css` under `@theme`. Change a hex value there and it propagates everywhere (Tailwind v4 reads these directly — no separate `tailwind.config.js` colors object to keep in sync).

```css
--color-ink: #0e0d0c;       /* base background */
--color-copper: #c17a4d;    /* accent */
--color-bone: #f5f0e8;      /* primary text */
```

Fonts: Fraunces (display), Inter (body), JetBrains Mono (labels/nav/tags) — loaded via Google Fonts `@import` at the top of `index.css`. Swap the URL if you want to self-host instead (better for Core Web Vitals — see below).

## Performance notes

- The 3D scene (`CrystalScene.tsx`) is code-split via `React.lazy` — it only loads when someone visits Home, so About/Skills/Projects/Contact stay lightweight.
- Pixel ratio is capped at `[1, 1.75]` in `CrystalScene.tsx` to avoid tanking frame rate on high-DPI mobile screens. Lower the max if you see jank on real devices.
- `prefers-reduced-motion` is respected globally (see `index.css`) — animations collapse to near-instant for users who've set that OS preference.
- Before deploying: run `npm run build` and check the console output for chunk-size warnings, and self-host the Google Fonts instead of the `@import` if you want to shave the extra request (see [Fontsource](https://fontsource.org/) as one option).

## Deployment

Any static host works (Vercel, Netlify, GitHub Pages). Since this uses `react-router-dom` with client-side routing, configure your host to redirect all paths to `index.html` (a `_redirects` or `vercel.json` rewrite rule) — otherwise refreshing `/projects` directly will 404.
