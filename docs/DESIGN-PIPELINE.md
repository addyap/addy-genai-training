# Design pipeline — hero, film and social images

The home page's signature assets are generated from code, so they can be re-made,
retuned or translated without hand work. Motion follows [MOTION.md](MOTION.md).

## 1. Hero: the report and its answer (WebGL2)

`src/components/home/heroField.ts` draws the hero: while the instruction types, a
40-page report assembles as page thumbnails on a tilted plane; when it is sent, the
pages dissolve and the kept particles stream, line by line, into the five-point
answer, sampled from the display font's glyphs (amber digits come from the
report's highlighted facts).

- Raw WebGL2, one buffer and one shader, no library. `HeroSection.tsx` drives it
  (typing, pointer, scroll, CTA warmth) and measures the copy's ink so the answer
  never overlaps text: side by side from 1180 px, in its own band under the copy below.
- The answer lines live in `HERO` (`HeroSection.tsx`) for both languages; keep them
  short (about 25 characters) and in step with `video/src/brand.ts`.
- Reduced motion, or no WebGL2: `drawStill()` paints the answer once in Canvas 2D.
- Return visit in the same session: the answer fades in, already formed.

## 2. Showreel and social cards (Remotion)

`video/` is a separate Remotion project, with the site's fonts and tokens in
`video/src/brand.ts`. `video/src/Field.tsx` imports the hero's `heroField.ts` and draws
it frame by frame, so the film, the social cards and the page share one renderer
(WebGL2, hence `--gl=angle`). Copy for both languages lives there too: keep it in step with
the site, and never add prices (the end card says "sur devis").

```bash
cd video && npm install
npm run dev                                   # Remotion Studio
npx remotion render Showreel-fr out/showreel-fr.mp4 --crf=18 --gl=angle
npx remotion still Social-fr out/social-fr.png --gl=angle
```

Web encodes (720p, silent, ~2–2.5 MB each: the particles cost bits), from the repo root:

```bash
ffmpeg -i video/out/showreel-fr.mp4 -vf scale=1280:-2 -c:v libvpx-vp9 -crf 36 -b:v 0 -an public/video/showreel-fr.webm
ffmpeg -i video/out/showreel-fr.mp4 -vf scale=1280:-2 -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart -an public/video/showreel-fr.mp4
ffmpeg -ss 11 -i video/out/showreel-fr.mp4 -frames:v 1 -vf scale=1280:-2 poster.png && cwebp -q 78 poster.png -o public/video/showreel-fr-poster.webp
```

Repeat with `-en`. The social cards go to `public/social-preview.png` (French) and
`public/social-preview-en.png` (English); `SEOHead.tsx` picks one per language.

On the site, `ShowreelSection.tsx` loads the film only near the viewport, plays it
muted only while it is on screen, never autoplays under reduced motion, and always
shows a pause control.
