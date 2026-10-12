# NOIRÉ PARFUMS — Next.js

A Next.js 14 (App Router) port of the single-file NOIRÉ prototype, with:

- **3D hero** — a `.glb` model rendered with `@react-three/fiber` + `drei`
- **Placeholder images** everywhere else (bottles, philosophy image, ingredient swatches)
- All original behaviour: GSAP reveals / scrub / magnetic buttons / custom cursor, fragrance filter,
  layered notes tabs, product dialog, local-storage bag, newsletter validation

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Requires Node 18.17+.

## 1. Add your 3D model (hero)

Put your file at:

```
public/models/hero.glb
```

That's it — it is auto-centred and auto-scaled. Until the file exists, the hero shows a simple
procedural stand-in bottle, so the section is never empty. If the file fails to load, the stand-in
is shown again and a warning is logged to the console.

Tuning lives in `src/lib/assets.js` → `HERO_MODEL`:

| Key | What it does |
| --- | --- |
| `url` | Path to the model (default `/models/hero.glb`) |
| `height` | Model is scaled so its height equals this value |
| `autoRotate`, `spinSpeed` | Slow turntable spin (off for reduced-motion users) |
| `pointerRotation`, `pointerTilt` | How much the model follows the cursor |
| `cameraZ`, `cameraFov` | Camera distance / field of view |
| `contactShadow` | Soft shadow under the model |

Model tips: keep it under ~5 MB (Draco/meshopt compression works), face the front toward +Z, and
bake materials into the GLB (lighting is a built-in studio setup, no external HDR is downloaded).

## 2. Replace the placeholder images

Every image path is listed in **`src/lib/assets.js`**. Either overwrite the files in `public/images/`
(same name) or change the path in that file, e.g. `'/images/products/santal-noir.png'`.

| Where it appears | File | Suggested size |
| --- | --- | --- |
| Collection cards, discovery results, notes, set, bag, dialog, composition, final CTA | `public/images/products/*.svg` (4 bottles) | 400 × 660, transparent PNG/WebP |
| Philosophy section | `public/images/philosophy.svg` | 1200 × 900 (4:3) |
| Ingredients grid | `public/images/ingredients/*.svg` (6) | 600 × 800 (3:4) |

If your bottle images have a different aspect ratio, update `width`/`height` in
`src/components/ProductImage.jsx` (the CSS scales by height, so only the ratio matters).

## Structure

```
src/
  app/            layout (fonts, metadata), page, globals.css (original styles)
  components/     one component per section + dialogs, cursor, motion
  context/        ShopContext — bag, product dialog, localStorage persistence
  lib/assets.js   ← all image paths + hero model settings
  lib/data.js     products, families, ingredients
public/
  models/         hero.glb goes here
  images/         placeholder images
```

## Notes

- Fonts (Cormorant Garamond, Inter, JetBrains Mono) are loaded with `next/font` at build time.
- Checkout is a demo only — no payments or newsletter backend (same as the prototype).
- Respects `prefers-reduced-motion`: no reveals, preloader skipped, model doesn't auto-spin.
