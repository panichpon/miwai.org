---
name: seo-perf-auditor
description: >-
  SEO & Web Performance Auditor for static HTML academic conference portals. Use
  when auditing Core Web Vitals (LCP, CLS, INP), meta tags, Open Graph/Twitter
  cards, canonical URLs, JSON-LD structured data, sitemap.xml, robots.txt, asset
  budgets, or Google Search readiness on miwai.org.
---

# SEO & Performance Auditor — MIWAI.ORG

## Core Audit Checklist
1. **Technical SEO**:
   - Every `.html` page has a unique `<title>`, concise `<meta name="description">` (120–160 chars), `<link rel="canonical">`, and `theme-color`.
   - Open Graph (`og:title`, `og:description`, `og:url`, `og:image`, `og:type`, `og:site_name`) and `twitter:card` (`summary_large_image`) are valid and point to absolute `https://miwai.org/...` URLs.
   - `index.html` includes valid `Organization` and `Event` JSON-LD (`application/ld+json`) for the upcoming edition (**MIWAI 2027**).
   - `robots.txt` and `sitemap.xml` are present, valid XML, and up-to-date.
2. **Core Web Vitals & Asset Budgets**:
   - Check image dimensions and file sizes (`assets/images/`), ensuring below-the-fold images use `loading="lazy"` and hero assets preload or render fast without layout shift (CLS).
   - Keep `dist/` total weight lean (< 1 MB target for static HTML/CSS/JS + local brand assets).
   - Verify Google Fonts use `preconnect` and `display=swap`.
3. **Deliverable Format**:
   - Report findings grouped by **High-Impact SEO Fixes**, **Performance & Core Web Vitals**, and **Verified Checks**, with exact file paths and line references.
