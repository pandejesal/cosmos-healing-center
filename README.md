# Cosmos Healing Center

A static, production-ready marketing site for **Swati Dabhi**, Reiki Grandmaster & Healer, built to `DESIGN.md` and `CONTENT.md`.

## Stack

- Vite + React + TypeScript
- `lucide-react` for interface icons
- Plain CSS with design tokens declared once in `:root`
- Vitest for pure helper unit tests

## Commands

```bash
npm install
npm run dev      # local development server
npm test         # Vitest unit tests
npx tsc --noEmit # strict type check
npm run build    # type check + production bundle in dist/
npm run preview  # serve the production bundle locally
```

## Structure

```
src/
  main.tsx                 app entry
  App.tsx                  page composition
  styles.css               design tokens and all component styles
  data/products.ts         curated product catalogue (CONTENT.md)
  lib/products.ts          pure filtering helper
  lib/recommendations.ts   pure intention-finder helper
  lib/whatsapp.ts          pure WhatsApp URL / message helpers
  lib/*.test.ts            unit tests for the helpers
  hooks/useReveal.ts       IntersectionObserver reveal hook
  components/              header, hero, sections, dialog, form, footer
```

## Behaviour notes

- Every enquiry control opens `https://wa.me/919427712739` with a URL-encoded, pre-filled message. The site does not submit to a server.
- All colour values live in `:root` in `src/styles.css`; shadows and translucency are tokens too.
- Motion is CSS-first with IntersectionObserver reveals, a rAF-driven magnetic CTA and capped portrait parallax. `prefers-reduced-motion` disables parallax, marquee, orbital detail and large transforms.
- Dialog uses a focus trap, Escape to close and returns focus to the product that opened it.
- The contact form composes a WhatsApp message; it never claims a server submission, sale, price or delivery promise.

## GitHub Pages

The `.github/workflows/deploy.yml` workflow runs type checks, tests and a production build on every push to `main`, then deploys `dist/` to GitHub Pages. The workflow builds with the repository base path so assets resolve correctly on the Pages URL.
