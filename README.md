# MIWAI.ORG

Official static web portal for **MIWAI** — *The International Conference on Multi-Disciplinary Trends in Artificial Intelligence* (formerly *The Multi-disciplinary International Workshop on Artificial Intelligence*, established 2007).

- **Live Portal**: [https://miwai.org/](https://miwai.org/)
- **Upcoming Edition**: [MIWAI 2027 — 20th Anniversary (Hyderabad, India, Sep 16–18, 2027)](https://miwai27.miwai.org/)
- **Springer Proceedings**: [Springer LNCS / LNAI Series](https://link.springer.com/conference/miwai)
- **Releases**: [GitHub Releases](https://github.com/panichpon/miwai.org/releases)

---

## Key Features

- **Zero-Dependency Static Stack**: Pure semantic HTML5, modern CSS3 (`css/style.css`), and Vanilla JavaScript (`js/main.js`) — no WordPress, no frameworks, no bundler required.
- **Dual Theme (Dark & Light Mode)**: Deep midnight-navy AI conference aesthetic by default with crisp Springer-paper Light Mode, automatic SVG logo switching, and FOUC prevention.
- **Interactive AI Hero**: 3D wireframe android visual composited with blend modes and a 60fps HTML5 Canvas featuring 90°/45° PCB circuit buses, via pads, SMD ICs, traveling signal packets, and click synaptic ripples (respects `prefers-reduced-motion`).
- **20-Year Conference Archive (2007–2027)**: Interactive SVG Global Footprint Map across 7 host countries, year-grouped Springer LNAI proceedings (`LNAI 7080`–`LNAI 17148`), live search/era filters, and one-click **Copy BibTeX** buttons.
- **WCAG 2.1 AA & SEO Ready**: Verified contrast ratios, keyboard navigation, skip links, Open Graph / Twitter Cards, `Organization` + `Event` JSON-LD, `robots.txt`, and `sitemap.xml`.
- **Automatic Cache-Busting**: `build-dist.py` injects MD5 content hashes (`?v=<hash>`) on CSS, JS, and key assets for clean Nginx deployments.

---

## Project Structure

```text
miwai.org/
├── index.html          # Homepage (Hero, MIWAI 2027 spotlight, Proceedings, News)
├── about.html          # Mission, founding heritage, salient features & AI scope
├── committee.html      # Steering Committee (2027), Convenors, Publicity & Web Admin
├── previous.html       # 20-Year Global Footprint Map, 23 Volumes & All 20 Editions
├── news.html           # Calls for Papers, proceedings releases & announcements
├── css/
│   └── style.css       # Dual-theme design system & responsive layouts
├── js/
│   └── main.js         # Canvas circuits, countdown, filters, BibTeX copy, map
├── assets/images/      # Vector SVG logos, favicon, founding covers & hero artwork
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # XML sitemap for all 5 pages
├── build-dist.py       # Production dist/ builder + versioned ZIP packager
├── AGENTS.md           # Project rules & Git Flow guidelines
└── .agents/skills/     # 8 specialized Agentic Web Engineering & Design skills
```

---

## Local Preview

Serve the repository root with Python's built-in HTTP server:

```bash
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

---

## Production Build & Release

Build a clean, cache-busted `dist/` folder (and optionally a versioned `.zip` archive):

```bash
# Build clean dist/ only
python build-dist.py

# Build dist/ and package releases/miwai-org-v1.1.0.zip
python build-dist.py --version v1.1.0 --zip
```

Publish a new GitHub Release (attaching the ZIP to the **Releases** sidebar):

```bash
git tag -a v1.1.0 -m "MIWAI.ORG v1.1.0"
git push origin v1.1.0
gh release create v1.1.0 releases/miwai-org-v1.1.0.zip --title "MIWAI.ORG v1.1.0" --generate-notes
```

Upload the contents of `dist/` (or unzip the release archive) directly into your Nginx web root.

---

## Git Branching Workflow (Git Flow)

```text
main  <--  develop (default)  <--  feature/*, fix/*, docs/*, chore/*
```

- Always branch new work off `develop` (never commit directly to `main`).
- Merge completed work into `develop`, then promote tested releases from `develop` into `main` and tag `vX.Y.Z`.
- `dist/` and `releases/` are git-ignored; release ZIP bundles live in **GitHub Releases**.

---

## Contact

**MIWAI Secretariat** — Zyntelligent (Research Unit)  
398 Village No. 20, Kham Riang, Kantharawichai, Maha Sarakham 44150, THAILAND  
Email: [miwai@miwai.org](mailto:miwai@miwai.org) | Facebook: [MIWAIsOfficial](https://www.facebook.com/MIWAIsOfficial)

© 2007–2027 MIWAI.ORG. All Rights Reserved.
