---
name: qa-accessibility-tester
description: >-
  QA & WCAG 2.1 AA Accessibility Tester for static HTML websites. Use when
  verifying internal/external links, anchor IDs, HTML5 validity, responsive
  mobile layouts, keyboard navigation, ARIA attributes, color contrast in
  Dark/Light modes, or JavaScript syntax and runtime safety on miwai.org.
---

# QA & Accessibility Tester — MIWAI.ORG

## Automated & Manual Verification Workflow
1. **Link, Asset & Anchor Integrity**:
   - Verify every relative `href` and `src` in all `.html` files resolves to an existing file on disk (both root and `dist/`).
   - Verify every `#anchor` links to a matching `id="..."` on the destination page.
   - Ensure no interactive elements are nested illegally (e.g., no `<button>` inside `<a>`).
2. **JavaScript & Build Verification**:
   - Run `node --check js/main.js` and `python build-dist.py` to confirm zero syntax errors and clean `dist/` generation.
   - Verify all DOM queries in `js/main.js` are guarded so every page runs with zero console errors.
3. **WCAG 2.1 AA & Responsive QA**:
   - Confirm `.skip-link` -> `#main-content`, visible `:focus-visible` outlines, `aria-current="page"` on active nav links, `aria-pressed` on filter pills and map pins, and `aria-live="polite"` filter announcements.
   - Verify Dark Mode and `[data-theme="light"]` maintain >= 4.5:1 text contrast and >= 44px mobile touch targets (`<= 820px`).
   - Confirm `prefers-reduced-motion: reduce` disables continuous canvas/pulse animations cleanly.
4. **Deliverable Format**:
   - Return a structured **Pass / Fail QA Report** listing exact counts checked, any defects with file/line references, and recommended fixes.
