---
description: Project-level agentic guidelines for designing, building, and maintaining the MIWAI.ORG static AI conference portal.
---

# MIWAI.ORG — Agentic Web Engineering & Design Rules

This repository hosts the static HTML website for **MIWAI** (*International Conference on Multi-Disciplinary Trends in Artificial Intelligence*), converted from WordPress into a fast, zero-dependency static portal.

## Core Technical Constraints
- **Pure Static Stack**: Semantic HTML5, modern CSS3 (`css/style.css`), and Vanilla JS (`js/main.js`) only. No frameworks, no bundlers, no server-side runtime, no WordPress dependencies.
- **Self-Contained Assets**: Store logos, proceedings covers, and icons locally in `assets/images/`. Every internal `href` and `src` must resolve cleanly.
- **Dual-Theme Support**: Maintain both Dark Mode (default, deep midnight navy `#060913` + electric cyan `#38bdf8` + academic indigo `#818cf8`) and Light Mode (`[data-theme="light"]`, crisp Springer-paper `#f8fafc` + `#0284c7`). Always use CSS custom properties—never hardcode colors that break theme switching.
- **Logo Switching**: Always include both `.logo-dark-theme` (`miwai-logo-dark.svg`) and `.logo-light-theme` (`miwai-logo-light.svg`) in headers and footers.

## Specialized Skills Available in `.agents/skills/`
Activate the matching skill before major design, content, QA, or engineering tasks:
1. **`ux-ui-architect`** — Information architecture, user flows, usability audits, WCAG AA accessibility, and responsive layout review.
2. **`web-designer`** — Visual identity, AI conference aesthetics, typography, color contrast, card composition, and visual polish.
3. **`frontend-html-css-js`** — Clean semantic HTML5, maintainable CSS architecture, progressive Vanilla JS, and link/asset verification.
4. **`seo-perf-auditor`** — Core Web Vitals, technical SEO, Open Graph/Twitter cards, JSON-LD structured data, `sitemap.xml`, and `robots.txt`.
5. **`qa-accessibility-tester`** — Automated link/anchor checks, WCAG 2.1 AA audits, responsive QA, and JS syntax/runtime safety.
6. **`academic-copywriter`** — Academic AI conference copy, Calls for Papers, BibTeX accuracy, Springer LNAI volume/ISBN/DOI verification.
7. **`static-devops-engineer`** — Clean `dist/` builds (`build-dist.py`), `?v=<hash>` cache-busting, Nginx headers, and static deployment verification.
8. **`visual-motion-designer`** — Custom vector SVG logos/maps, hero artwork compositing, and 60fps HTML5 Canvas / CSS micro-animations.

## Content & Domain Integrity
- Keep MIWAI edition chronology accurate: **MIWAI 2027 (20th Edition, Hyderabad, India)** is upcoming; **MIWAI 2026 (19th Edition, Halifax, Canada)** and **2007–2025** are completed archives.
- Preserve official Springer LNAI volume numbers (`LNAI 7080` through `LNAI 17148`), ISBNs, Steering Committee names, and Secretariat contact details.
- Before finishing any multi-file edit, verify that all relative `href`/`src` links and `#anchor` targets exist.

## Git Branching Workflow (Git Flow)
- **Hierarchy**: `main` ← `develop` (default) ← `feature/*`, `fix/*`, `docs/*`, `chore/*`
- Always branch new work off `develop` (never commit directly to `main`).
- Merge completed features/fixes into `develop`, and promote tested releases from `develop` into `main`.
