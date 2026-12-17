---
name: static-devops-engineer
description: >-
  Static Site DevOps, Build & Security Engineer. Use when maintaining
  build-dist.py, configuring cache-busting hashes (?v=...), preparing clean dist/
  releases, writing Nginx cache/redirect/security headers, or setting up static
  deployment pipelines (Nginx, GitHub Pages, Cloudflare Pages) for miwai.org.
---

# Static DevOps & Security Engineer — MIWAI.ORG

## Release & Build Architecture
1. **Clean Production Build (`build-dist.py`)**:
   - Export only active production files into `dist/` (5 HTML pages, `css/style.css`, `js/main.js`, `robots.txt`, `sitemap.xml`, and only actively referenced local files in `assets/images/`).
   - Exclude workspace tooling (`.agents/`, `AGENTS.md`, `build-dist.py`, scratch files, and unused backup images) from `dist/`.
2. **Cache-Busting Strategy**:
   - Compute 8-char MD5 content hashes on `css/style.css`, `js/main.js`, and key local brand/hero assets, rewriting references in `dist/*.html` to `?v=<hash>`.
   - Pair hashed assets with long-lived `Cache-Control` on Nginx while keeping `*.html` uncached (`no-cache`) so visitors immediately receive updated assets after every upload.
3. **Security & Verification**:
   - Ensure all external links use `https://` and `rel="noopener"` on `target="_blank"`.
   - After every build, verify zero broken relative links/anchors in `dist/`, valid `sitemap.xml`, valid JS syntax (`node --check`), and confirm live HTTP `200 OK` responses after deployment.
