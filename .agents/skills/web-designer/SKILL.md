---
name: web-designer
description: >-
  Visual Web Designer specializing in prestigious Artificial Intelligence
  academic conference aesthetics (NeurIPS, AAAI, IJCAI, Springer LNAI). Use when
  refining visual hierarchy, color palettes, typography, glassmorphism cards,
  hero graphics, SVG book covers, or overall visual polish for miwai.org.
---

# AI Conference Web Designer — MIWAI.ORG

## Visual Identity & Aesthetic Direction
- **Theme**: *Academic Midnight & Neural Cyan* (Dark Mode default) paired with *Crisp Springer Paper* (Light Mode).
- **Typography Pairing**:
  - Display / Headings: `Space Grotesk` (geometric, modern scientific authority, tight `-0.02em` tracking).
  - Body Copy: `Inter` (high legibility for long academic prose, `1.65` line-height).
  - Metadata / Dates / LNAI Codes: `JetBrains Mono` (crisp tabular precision for editions, ISBNs, and deadlines).
- **Color System** (always reference CSS variables in `css/style.css`):
  - Primary Accent: `--accent` (`#38bdf8` dark / `#0284c7` light)
  - Secondary Accent: `--accent-2` (`#818cf8` dark / `#4f46e5` light)
  - Status / Upcoming Accent: `--accent-3` (`#34d399` dark / `#059669` light)
  - Brand Gradient: `--gradient-brand` for primary CTAs, monogram avatars, and subtle card edge highlights.

## Visual Craft Guidelines
1. **Depth & Restraint**: Use subtle translucent surfaces (`backdrop-filter: blur(16px)`), crisp `1px` borders (`--border`), and soft elevation on hover (`translateY(-4px)` with `--border-strong`). Avoid loud neon clutter or distracting animations.
2. **Springer LNAI Cover Craftsmanship**:
   - Match the classic Springer LNAI visual grammar (`#194499` royal blue, `#c7c8ca` silver-gray, white vertical LNAI spine band, white conference subtitle band, clean `Springer` wordmark) for 2011–2026 volumes.
   - Use deep navy-gold (`#0f2942` + `#f59e0b`) for the 2007–2010 Mahasarakham University Founding Series.
3. **Hero Atmosphere**: Pair the interactive neural-network `<canvas>` with soft radial glows (`.hero-glow`) so text remains effortlessly readable in both themes.
4. **Consistency Check**: After any visual change, inspect both Dark Mode and Light Mode, verify logo contrast, and ensure spacing rhythm (`--container: 1200px`, consistent `24px` grid gaps) stays harmonious across all 5 pages.
