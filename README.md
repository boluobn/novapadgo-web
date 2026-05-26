# NovaPadGo Marketing Site

Bilingual (English + 简体中文) marketing site for the [NovaPadGo](https://apps.apple.com/cn/app/novapadgo/id6752112019) macOS app. Astro 5 + Tailwind, static output.

## Scripts

```bash
npm run dev                  # local dev server at http://localhost:4321
npm run build                # static build to ./dist
npm run preview              # preview the production build
npm run optimize:screenshots # re-encode public/screenshots/**/*.png to .webp
```

## Routes

- `/` — English (default)
- `/zh/` — Simplified Chinese
- On first visit to `/`, a client-side script reads `navigator.languages`. Any `zh-*` variant redirects to `/zh/`; everything else stays on `/`. The choice persists in `localStorage.npg.lang` and can be overridden by the header language switcher.

## Editing content

All copy lives in `src/i18n/{en,zh}.json`. Components read from there via `getDict(lang)` in `src/i18n/useT.ts`.

## Assets

- `public/icon.png` — app icon (used as favicon + apple-touch-icon)
- `public/logo.png` — wordmark
- `src/assets/hero.png` — hero render, auto-optimized to AVIF/WebP at build time
- `public/screenshots/{en,zh}/*.webp` — language-specific screenshots

To add or replace screenshots: drop new PNGs into `public/screenshots/{en,zh}/`, run `npm run optimize:screenshots`, delete the PNGs, and update the manifest in `src/components/ScreenshotShowcase.astro`.

## Deploy

The site is pure static output (`dist/`). Drop it on Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static host. No server required.
