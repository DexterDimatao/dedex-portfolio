# Dexter P. Dimatao — Portfolio

A single-page developer & hardware enthusiast portfolio blending **Swiss Minimalism** and **Manga Studio** aesthetics, built with React, Vite, Tailwind CSS, and Framer Motion.

## Quick Start (One Command)

```bash
npm install && npm run dev
```

Or if dependencies are already installed:

```bash
npm run dev
```

## Build & Preview

```bash
npm run build
npm run preview
```

## Deploy to Vercel

This repository is configured to deploy to Vercel as-is (`vercel.json` sets Vite + `dist`):

1. Push the project to GitHub (`git push`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the defaults (`npm run build`, output directory `dist`) and click **Deploy**.

## Editing Content

All portfolio copy, skills, projects, timeline entries, and social/contact links live in one file:

- [`src/data/portfolio.js`](./src/data/portfolio.js)

Edit that file to update:
- **Owner bio & quick facts** (`owner`)
- **Navigation links** (`nav`)
- **Skills & proficiency bars** (`skills`)
- **Projects** (`projects` — turn `"Coming Soon"` cards into live projects by adding a `url` and updating `status: 'LIVE'`)
- **Education timeline** (`timeline`)
- **Contact & social URLs** (`contact`)

## Swapping Owner Photos

Replace the image files in `src/assets/` keeping the exact filenames (or update imports in `src/data/portfolio.js`):

- `src/assets/owner-1.jpg` — Hero portrait photo
- `src/assets/owner-2.jpg` — About section photo (currently a workbench placeholder)

## Re-Slicing the Sprite Sheet or Adding Icons

- **Re-slice the 6×6 sprite sheet**: Replace `tools/sprite-sheet.png` (or update `CONFIG["source_image"]` and `CONFIG["grid"]` in [`tools/slice-sprite.py`](./tools/slice-sprite.py)) and run:
  ```bash
  python tools/slice-sprite.py
  ```
  Debug previews are written to `tools/debug/detection-preview.png` and `tools/debug/contact-sheet.png`.
- **Add or replace a single icon**: Drop an SVG (using `fill="currentColor"` and optional `fill="var(--accent, #CC47FE)"`) into the matching folder under `src/assets/icons/` and export it in [`src/assets/icons/index.js`](./src/assets/icons/index.js) so `<Icon name="..." />` can render it.
