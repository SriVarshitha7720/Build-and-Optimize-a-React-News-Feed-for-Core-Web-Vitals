# React Core Web Vitals News Feed

This repository demonstrates the impact of frontend performance anti-patterns and their systematic optimizations.

## Core Web Vitals Performance Report

| Metric | v1 Broken | v2 Fixed | Improvement (Δ) |
| --- | --- | --- | --- |
| FCP | 2.4 s | 0.8 s | -1.6 s (-66.7%) |
| LCP | 2.8 s | 1.2 s | -1.6 s (-57.1%) |
| CLS | 0.662 | 0.000 | -0.662 (-100.0%) |
| TTI | 4.8 s | 1.1 s | -3.7 s (-77.1%) |
| TBT | 2,170 ms | 0 ms | -2,170 ms (-100.0%) |
| Performance Score | 41 | 98 | +57 (+139.0%) |

## Implemented Optimizations

### 1. Font and CSS loading (FCP)
- Added `preconnect` hints for Google Fonts origins in `index.html`.
- Changed Google Fonts stylesheet to load asynchronously via `media="print" onload="this.media='all'"`.
- Ensured `font-display: swap` is enabled via the Google Fonts URL query string.

### 2. LCP Hero Image (LCP)
- Converted image from a slow 1MB PNG to a high-efficiency WebP format (`/hero.webp`).
- Preloaded `/hero.webp` in `index.html`'s `<head>` with `fetchpriority="high"`.
- Set explicit `width` (1200) and `height` (630) attributes on the `<img>` tag.
- Removed `loading="lazy"` since it is an above-the-fold hero element, and added `fetchpriority="high"` and `decoding="async"`.

### 3. Cumulative Layout Shift (CLS)
- Set explicit dimensions (`width` and `height`) on all thumbnail and avatar images in `ArticleCard`.
- Reserved a container wrapper with `minHeight: 114` for the dynamic late-loading ad banner in `App.tsx` so that its injection does not shift the main content grid.

### 4. Deferring Long Tasks (TBT / TTI)
- Removed the 600ms CPU-blocking loop from the initial component mount lifecycle.
- Deferred the heavy analytics initialization using `scheduler.postTask` with `{ priority: 'background' }` (falling back to `setTimeout(..., 0)`), ensuring the main thread stays completely responsive during initial paint and interaction.

### 5. Bundle Size Optimization
- Replaced the heavy `lodash` library import with native JavaScript ES6 array `.sort()` for sorting articles by date.
- Completely removed `lodash` and `@types/lodash` dependencies from `package.json`, shrinking the production JS bundle by over 70KB.

## Lighthouse Reports

- Broken Baseline Report: [`lighthouse-v1-broken.html`](./lighthouse-v1-broken.html)
- Fixed Optimized Report: [`lighthouse-v2-fixed.html`](./lighthouse-v2-fixed.html)
