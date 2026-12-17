---
name: visual-motion-designer
description: >-
  Visual Asset, SVG Illustrator & Motion Designer for AI conference websites.
  Use when designing or refining custom SVG brand marks, favicons, world maps,
  hero artwork (via image-generator or SVG), blend-mode compositing, or smooth
  60fps HTML5 Canvas / CSS micro-animations on miwai.org.
---

# Visual Asset & Motion Designer — MIWAI.ORG

## Visual & Motion Principles
1. **Brand Mark Craftsmanship**:
   - Maintain both Dark (`miwai-logo-dark.svg`) and Light (`miwai-logo-light.svg`) vector brand marks using pure SVG paths (zero external font dependencies inside `<img>`) plus matching `miwai-favicon.svg`.
   - Preserve MIWAI's signature visual identity: optically balanced Neural Circuit Brain emblem + heritage rounded slab-serif `MIW` lifted above `A`'s extended underline + prominent `AI`.
2. **Hero Artwork & Compositing**:
   - Composite dark-ground 3D wireframe artwork (`ai-robot-face.jpg`) seamlessly via `mix-blend-mode: screen` in Dark Mode and `invert(1) hue-rotate(180deg) + mix-blend-mode: multiply` in Light Mode with soft radial `mask-image` edge fades.
3. **60fps Canvas & Micro-Animations**:
   - Keep `#neural-canvas` (PCB 90°/45° parallel bus traces, hollow via pads, mini SMD ICs, traveling signal packets, synaptic click ripples) and hero vertical float GPU-friendly (`translate3d`).
   - Always pause `requestAnimationFrame` loops when `document.hidden` or off-viewport (`IntersectionObserver`) and respect `@media (prefers-reduced-motion: reduce)`.
