# Design pipeline — hero, film and social images

The home page's signature assets are generated from code, so they can be re-made,
retuned or translated without hand work. Motion follows [MOTION.md](MOTION.md).

## 1. Hero: the living canvas (DOM, no canvas element)

`src/components/home/HeroCanvas.tsx` puts a tilted 3D board beside the copy, in a slow
aurora. Four AI agents (text, visuals, data, voice & flows) build eight pieces of work at
once: each starts as a measured wireframe, its agent's cursor draws the frame, then the
content arrives (a poster resolves out of noise, bars grow, lines write, a waveform moves).
The prompt box under the headline (`HeroPrompt`) types each instruction as it starts; once
the board is full, pieces are remade one at a time. The board follows the pointer.

- Content and layout live in `src/components/home/heroCanvas.data.ts` (board 940×720,
  both languages). Keep FR and EN in step and the content modest (no invented results).
- All real DOM text: the prerender shows the finished board; reduced motion shows it still;
  remaking pauses off screen and in hidden tabs.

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
