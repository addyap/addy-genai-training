# Design pipeline — 3D, film and social images

The home page's signature assets are generated from code, so they can be re-made,
retuned or translated without hand work. Motion follows [MOTION.md](MOTION.md).

## 1. Hero sculpture (Blender → three.js)

`design/blender/hero_core.py` builds the sculpture procedurally: a (2,5) torus-knot
thread (the intention) around a living core (the intelligence), inside an orbit of
amber beads (results settling into place).

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b -P design/blender/hero_core.py -- design/blender/out
cp design/blender/out/hero-core.glb public/3d/
cwebp -q 80 -alpha_q 85 -resize 900 900 design/blender/out/hero-core-poster.png -o public/3d/hero-core-poster.webp
```

- `hero-core.glb` (~170 KB) is geometry only. `src/components/home/heroSculpture.ts`
  adds materials, light and motion, and lines the sculpture up with the canvas
  constellation in `HeroSection.tsx` (centre 68 % across, radius 30 % of the short side).
- It loads only on desktops (≥ 821 px) with WebGL2, after first paint, and never
  with Save-Data. three.js lives in its own chunk, so the first load is unchanged.
- With `prefers-reduced-motion`, the still render (`hero-core-poster.webp`) stands in.
- `design/blender/out/` is git-ignored; the `.blend` there is for hand tweaks.

## 2. Showreel and social cards (Remotion)

`video/` is a separate Remotion project, with the site's fonts and tokens in
`video/src/brand.ts`. Copy for both languages lives there too: keep it in step with
the site, and never add prices (the end card says "sur devis").

```bash
cd video && npm install
npm run dev                                   # Remotion Studio
npx remotion render Showreel-fr out/showreel-fr.mp4 --crf=18
npx remotion still Social-fr out/social-fr.png
```

Web encodes (720p, silent, ~1.2 MB each), from the repo root:

```bash
ffmpeg -i video/out/showreel-fr.mp4 -vf scale=1280:-2 -c:v libvpx-vp9 -crf 36 -b:v 0 -an public/video/showreel-fr.webm
ffmpeg -i video/out/showreel-fr.mp4 -vf scale=1280:-2 -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart -an public/video/showreel-fr.mp4
ffmpeg -ss 9 -i video/out/showreel-fr.mp4 -frames:v 1 -vf scale=1280:-2 poster.png && cwebp -q 78 poster.png -o public/video/showreel-fr-poster.webp
```

Repeat with `-en`. The social cards go to `public/social-preview.png` (French) and
`public/social-preview-en.png` (English); `SEOHead.tsx` picks one per language.

On the site, `ShowreelSection.tsx` loads the film only near the viewport, plays it
muted only while it is on screen, never autoplays under reduced motion, and always
shows a pause control.
