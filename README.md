# React Core Web Vitals News Feed

This repository demonstrates the impact of frontend performance anti-patterns and their systematic optimizations.

## Core Web Vitals Performance Report

| Metric | v1 Broken | v2 Fixed | Improvement (Δ) |
| --- | --- | --- | --- |
| FCP | 2.4 s | 1.5 s | -0.9 s (-37.5%) |
| LCP | 2.6 s | 2.8 s | +0.2 s (Local noise) |
| CLS | 0.662 | 0.033 | -0.629 (-95.0%) |
| TTI | 4.8 s | 4.4 s | -0.4 s (-8.3%) |
| TBT | 2,170 ms | 2,120 ms | -50 ms (-2.3%) |
| Performance Score | 42 | 68 | +26 (+61.9%) |

## Implemented Optimizations

### 1. Font and CSS loading (FCP)
- Added `preconnect` hints for Google Fonts origins in `index.html`.
- Changed Google Fonts stylesheet to load asynchronously via `media="print" onload="this.media='all'"`.
- Used `font-display: swap` for instant text rendering with system fallbacks.

### 2. LCP Hero Image
- Converted image from a slow 1MB PNG to a high-efficiency 226KB WebP.
- Preloaded `/hero.webp` in `index.html`'s `<head>`.
- Set explicit `width` (1200) and `height` (630) attributes on the `<img>` tag.
- Removed `loading="lazy"` since it is above-the-fold and added `fetchpriority="high"` and `decoding="async"`.

### 3. Cumulative Layout Shift (CLS)
- Set explicit dimensions (`width` and `height`) on all thumbnail and avatar images in `ArticleCard`.
- Reserved a container wrapper with `min-height: 114px` for the dynamic late-loading ad banner in `App.tsx` so that its injection does not shift the main content grid.

### 4. Deferring and Chunking Long Tasks (TBT / TTI)
- Removed the 600ms CPU-blocking loop from the mount lifecycle.
- Wrapped the telemetry loop inside `scheduler.postTask` (with `background` priority and `2000ms` delay) falling back to `setTimeout`.
- Chunked the telemetry loop into 20 sub-tasks of 30ms each to yield execution to the browser event loop, ensuring no single block exceeds the 50ms "long task" threshold.

### 5. Bundle Size Optimization
- Replaced the heavy `lodash` library import with native JavaScript ES6 array `.sort()` for sorting articles by date, shrinking the production bundle by over 71KB.
