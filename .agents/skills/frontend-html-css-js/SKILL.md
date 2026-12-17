---
name: frontend-html-css-js
description: >-
  Static Frontend Engineer for pure HTML5, CSS3, and Vanilla JavaScript. Use when
  building new pages or sections, refactoring css/style.css or js/main.js,
  optimizing performance, adding client-side interactivity, or verifying HTML
  structure and asset links on miwai.org.
---

# HTML5 / CSS3 / Vanilla JS Engineer — MIWAI.ORG

## Engineering Standards
1. **Semantic HTML5**:
   - Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, and `<time datetime="...">`.
   - Add `rel="noopener"` on all `target="_blank"` external links and `loading="lazy"` on below-the-fold images.
2. **Modular CSS (`css/style.css`)**:
   - Define all colors, radii, shadows, and fonts via `:root` and `[data-theme="light"]` custom properties.
   - Use modern CSS Grid (`auto-fill`, `minmax`), Flexbox, and `clamp()` fluid typography.
   - Maintain responsive breakpoints (`1024px`, `820px`, `540px`) and `@media (prefers-reduced-motion: reduce)`.
3. **Zero-Dependency Vanilla JS (`js/main.js`)**:
   - Wrap code in an IIFE with `'use strict'`.
   - Guard every DOM lookup (`if (el)`) so one shared `js/main.js` runs cleanly across all pages without console errors.
   - Use `IntersectionObserver` for scroll reveals, `requestAnimationFrame` for the hero neural canvas, `localStorage` for theme persistence, and reusable `data-filter-group` / `data-filter-item` attributes for search and category pills.

## Verification Checklist
Before completing any frontend task:
1. Verify every relative `href` and `src` in all `.html` files resolves to an existing file on disk.
2. Verify every `#anchor` link targets an existing `id="..."` on the destination page.
3. Check that new components inherit theme variables cleanly in both Dark and Light modes.
4. Preview via the local HTTP server (`python -m http.server 8080`) on desktop and mobile widths.
