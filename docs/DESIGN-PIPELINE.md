# Design pipeline — hero, film and social images

The home page's signature assets are generated from code, so they can be re-made,
retuned or translated without hand work. Motion follows [MOTION.md](MOTION.md).

## 1. Hero: the studio (DOM, no canvas)

`src/components/home/HeroStudio.tsx` performs the hero's promise beside the copy: one
everyday sentence types into a prompt, and the studio designs its answer live. An "IA"
cursor lays the document out as outlined blocks tagged with their real measurements,
writes into them word by word (skeleton bars sit on the true line positions, so
nothing reflows), then checks the result (sources, real word count). The stage takes
each use case's hue through the registered `--hue` custom property.

- Content lives in `src/components/home/heroStudio.data.ts`: one use case per team, both
  languages. Keep FR and EN in step, the examples modest and plausible, and the artifacts
  short enough to fit the sheet (`.studio-paper` min-height).
- All of it is real text: the prerender shows the first case finished, screen readers get
  the instruction and result as text, and the clock pauses off screen or in a hidden tab.
- Reduced motion: each case is shown finished; return visit in the same session: the first
  case opens finished, then the cycle carries on.

## 2. Showreel and social cards (Remotion)

`video/` is a separate Remotion project, with the site's fonts and tokens in
`video/src/brand.ts`. `video/src/Field.tsx` draws the particle field
(`src/components/home/heroField.ts`, the previous hero's renderer, now used by the film
and social cards only) frame by frame (WebGL2, hence `--gl=angle`). Copy for both languages lives there too: keep it in step with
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
