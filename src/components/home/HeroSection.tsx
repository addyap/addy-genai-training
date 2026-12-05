import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { useLocale, localizePath, type Locale } from '@/i18n';
import { CONTACT_URL, whatsappUrl } from '@/lib/site';
import {
  createHeroField, drawStill, FLOW_DURATION,
  type FieldLayout, type FieldLayoutInput, type FieldRegion, type HeroField,
} from './heroField';

/**
 * Signature hero — « De l'intention à l'intelligence ».
 * A real instruction types itself while a 40-page report assembles in particles.
 * When it is sent, the report evaporates and what matters streams, line by line,
 * into the five-point answer it asked for (heroField.ts, raw WebGL2). The brand's
 * promise, a plain sentence in and a reliable result out, performed, not described.
 * Reduced motion or no WebGL2: the answer is painted once, still.
 */

const HERO = {
  fr: {
    kicker: '03 · IA générative · Antony Addy',
    prompt: 'Résume ce rapport de 40 pages en 5 points pour mon équipe.',
    deckLabel: 'rapport-annuel.pdf · 40 pages',
    answerLabel: 'Réponse · 5 points',
    answer: [
      'Ventes : +12 % sur un an',
      '3 marchés prioritaires',
      'Coûts logistiques : +8 %',
      '2 recrutements clés',
      'Décision attendue au T2',
    ],
    head1: "De l'intention",
    head2a: 'à ',
    head2b: "l'intelligence",
    subA: 'Je forme vos équipes à transformer une phrase du quotidien en un résultat ',
    subFiable: 'fiable',
    subB: " avec l'IA générative — ",
    subJargon: 'sans jargon',
    subC: ', sur vos propres cas d’usage.',
    meta: "Formateur certifié d'État · Fréjus · Cannes · présentiel & distanciel · en français ou en anglais",
    quote: 'Demander un devis',
    seeTraining: 'Voir les formations',
    whatsapp: 'Une question ? WhatsApp',
    newTab: " (s'ouvre dans un nouvel onglet)",
  },
  en: {
    kicker: '03 · Generative AI · Antony Addy',
    prompt: 'Summarise this 40-page report into 5 points for my team.',
    deckLabel: 'annual-report.pdf · 40 pages',
    answerLabel: 'Answer · 5 points',
    answer: [
      'Sales up 12% on last year',
      '3 priority markets',
      'Logistics costs up 8%',
      '2 key hires needed',
      'Decision due in Q2',
    ],
    head1: 'From intention',
    head2a: 'to ',
    head2b: 'intelligence',
    subA: 'I train your teams to turn an everyday sentence into a ',
    subFiable: 'reliable',
    subB: ' result with generative AI — ',
    subJargon: 'no jargon',
    subC: ', on your own real use cases.',
    meta: 'State-certified trainer · Fréjus · Cannes · on-site & remote · in French or English',
    quote: 'Get a quote',
    seeTraining: 'See the training',
    whatsapp: 'A question? WhatsApp',
    newTab: ' (opens in a new tab)',
  },
} satisfies Record<Locale, Record<string, string | string[]>>;

const SEEN_KEY = 'hero-seen';
/** Side-by-side layout from here; below it, the report sits under the copy. */
const SIDE_MQ = '(min-width: 1180px)';

const HeroSection = () => {
  const locale = useLocale();
  const t = HERO[locale];
  const lp = (href: string) => localizePath(href, locale);
  const handleNavClick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const typedRef = useRef<HTMLSpanElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const deckLabelRef = useRef<HTMLSpanElement>(null);
  const answerLabelRef = useRef<HTMLSpanElement>(null);

  // Mutable animation state kept in refs so the rAF loop never re-renders React.
  const warm = useRef({ t: 0, v: 0 });   // CTA-hover warmth 0..1

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const copy = copyRef.current;
    const slot = slotRef.current;
    if (!stage || !canvas || !copy || !slot) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const side = window.matchMedia(SIDE_MQ);
    const phone = !window.matchMedia('(min-width: 640px)').matches;

    // Second visit in this session: skip the performance, keep the composition.
    let quick = false;
    try {
      quick = sessionStorage.getItem(SEEN_KEY) === '1';
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch { /* storage blocked — play the full intro */ }

    // ---- where the report and its answer live ----
    const measure = (): FieldLayoutInput | null => {
      const s = stage.getBoundingClientRect();
      const W = s.width, H = s.height;
      if (W < 2 || H < 2) return null;
      let region: FieldRegion;
      if (side.matches) {
        // right of the copy's actual ink (text runs, not their block boxes), so
        // nothing ever overlaps the text
        let right = 0;
        const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
        const r = document.createRange();
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          if (!n.textContent?.trim() || n.parentElement?.closest('.sr-only, .hero-prompt')) continue;
          r.selectNodeContents(n);
          for (const box of r.getClientRects()) right = Math.max(right, box.right - s.left);
        }
        copy.querySelectorAll<HTMLElement>('.hero-cta > *').forEach((el) => {
          right = Math.max(right, el.getBoundingClientRect().right - s.left);
        });
        // the prompt is still typing: measure the whole sentence it will become
        const prompt = copy.querySelector<HTMLElement>('.hero-prompt');
        if (prompt) {
          const g = document.createElement('canvas').getContext('2d');
          if (g) {
            g.font = getComputedStyle(prompt).font;
            right = Math.max(right, prompt.getBoundingClientRect().left - s.left + g.measureText(`>_  ${t.prompt}  `).width);
          }
        }
        const x = Math.max(right + 64, W * 0.5);
        const rEdge = W - Math.max(64, (W - 1152) / 2 - 120);
        region = { x, y: H * 0.12, w: Math.max(240, rEdge - x), h: H * 0.76 };
      } else {
        const r = slot.getBoundingClientRect();
        region = { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
      }
      return {
        width: W, height: H, region, lines: [...t.answer],
        ambient: phone ? 260 : 900,
        density: phone ? 0.7 : 1,
      };
    };

    const placeLabels = (l: FieldLayout | null) => {
      if (!l) return;
      const set = (el: HTMLElement | null, x: number, y: number) => {
        if (el) { el.style.left = `${Math.round(x)}px`; el.style.top = `${Math.round(y)}px`; }
      };
      set(deckLabelRef.current, l.deckBottom.x, l.deckBottom.y);
      set(answerLabelRef.current, l.answerTop.x, l.answerTop.y - Math.max(26, l.answerFont * 1.1));
    };

    let disposed = false;
    let cleanup: (() => void) | undefined;
    const fontReady = (document.fonts?.load('700 40px "Bricolage Grotesque"') ?? Promise.resolve())
      .catch(() => undefined);
    const timeout = new Promise((r) => setTimeout(r, 1500));

    stage.classList.add('is-live');

    // ---- still frame: reduced motion, or no WebGL2 ----
    const still = () => {
      if (typedRef.current) typedRef.current.textContent = t.prompt;
      stage.classList.add('is-done', 'is-still');
      const paint = () => { const m = measure(); if (m) placeLabels(drawStill(canvas, m)); };
      Promise.race([fontReady, timeout]).then(() => { if (!disposed) paint(); });
      const ro = new ResizeObserver(() => paint());
      ro.observe(stage);
      cleanup = () => ro.disconnect();
    };

    if (reduce) { still(); return () => { disposed = true; cleanup?.(); }; }

    let field: HeroField | null = null;
    try { field = createHeroField(canvas); } catch { field = null; }
    if (!field) { still(); return () => { disposed = true; cleanup?.(); }; }
    const f = field;

    // ---- story state ----
    const promptText = t.prompt;
    let progress = 0;           // share of the prompt typed, 0..1
    let build = 0;              // report assembly, eased
    let sentAt: number | null = null; // when the instruction was "sent" (ms)
    let fade = quick ? 0 : 1;
    const t0 = performance.now();
    const pointer = { x: -9999, y: -9999, on: 0, onT: 0 };
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    let scroll = 0;
    let ready = false;

    const relayout = () => {
      const m = measure();
      if (!m) return;
      placeLabels(f.layout(m));
      ready = true;
    };

    // ---- loop: runs only while the hero is on screen and the tab is visible ----
    let raf = 0, running = false, last = performance.now(), onScreen = true;
    const frame = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const k = (ms: number) => 1 - Math.exp(-dt / ms); // frame-rate independent easing
      build += (progress - build) * k(180);
      tilt.x += (tilt.tx - tilt.x) * k(400);
      tilt.y += (tilt.ty - tilt.y) * k(400);
      pointer.on += (pointer.onT - pointer.on) * k(300);
      warm.current.v += (warm.current.t - warm.current.v) * k(200);
      if (quick) fade += (1 - fade) * k(260);
      if (ready) {
        f.draw({
          time: (now - t0) / 1000,
          build,
          flow: sentAt === null ? -1 : (now - sentAt) / 1000,
          pointer, tilt, scroll,
          warm: warm.current.v,
          fade,
        });
      }
      if (running) raf = requestAnimationFrame(frame);
    };
    const sync = () => {
      const should = onScreen && !document.hidden && !disposed;
      if (should && !running) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
      if (!should && running) { running = false; cancelAnimationFrame(raf); }
    };
    const io = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync(); });
    io.observe(stage);

    // ---- interactions ----
    const onMove = (e: PointerEvent) => {
      if (!running || e.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
      const inside = pointer.y >= 0 && pointer.y <= r.height;
      pointer.onT = inside ? 1 : 0;
      tilt.tx = inside ? (pointer.x / r.width - 0.5) * 2 : 0;
      tilt.ty = inside ? (pointer.y / r.height - 0.5) * 2 : 0;
    };
    const onLeave = () => { pointer.onT = 0; tilt.tx = 0; tilt.ty = 0; };
    const onScroll = () => {
      // Side by side, the answer dissolves on the first scroll; stacked, it sits below
      // the fold and must stay put while people scroll down to it.
      scroll = side.matches ? Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.85))) : 0;
    };
    let resizeTimer: number | undefined;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(relayout, ready ? 120 : 0);
    });
    window.addEventListener('pointermove', onMove);
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', sync);

    // ---- the instruction types itself; sending it summarises the report ----
    let typeTimer: number | undefined;
    const send = () => {
      sentAt = performance.now();
      stage.classList.remove('is-typing');
      stage.classList.add('is-done');
    };
    const begin = () => {
      if (disposed) return;
      relayout();
      ro.observe(stage);
      sync();
      if (quick) {
        stage.classList.add('is-quick');
        if (typedRef.current) typedRef.current.textContent = promptText;
        progress = 1; build = 1;
        send();
        sentAt = performance.now() - (FLOW_DURATION + 2) * 1000;
        return;
      }
      const type = (i: number) => {
        if (typedRef.current) typedRef.current.textContent = promptText.slice(0, i);
        progress = i / promptText.length;
        if (i >= promptText.length) { typeTimer = window.setTimeout(send, 380); return; }
        const ch = promptText[i];
        const delay = ch === ' ' ? 42 : ch === ',' ? 160 : 22 + Math.random() * 22;
        typeTimer = window.setTimeout(() => type(i + 1), delay);
      };
      typeTimer = window.setTimeout(() => {
        stage.classList.add('is-typing');
        type(1);
      }, 650);
    };
    // Glyphs are sampled from the display font, so wait for it (briefly).
    Promise.race([fontReady, timeout]).then(begin);

    return () => {
      disposed = true;
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      clearTimeout(resizeTimer);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', sync);
      if (typeTimer) clearTimeout(typeTimer);
      f.dispose();
    };
  }, [t.prompt, t.answer]);

  const warmOn = () => { warm.current.t = 1; };
  const warmOff = () => { warm.current.t = 0; };

  return (
    <section ref={stageRef} className="hero-stage">
      <canvas ref={canvasRef} className="hero-field" aria-hidden="true" />
      <span ref={deckLabelRef} className="hero-field-label is-deck" aria-hidden="true">{t.deckLabel}</span>
      <span ref={answerLabelRef} className="hero-field-label is-answer" aria-hidden="true">
        <span className="dot" />{t.answerLabel}
      </span>

      <div className="hero-content relative z-[3] w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div ref={copyRef} className="hero-copy">
        <span className="hero-kicker hero-reveal">
          <span className="dot" />
          {t.kicker}
        </span>

        <h1 className="hero-head mt-6 text-white">
          <span className="line"><span>{t.head1}</span></span>
          <span className="line"><span>{t.head2a}<span className="hero-grad">{t.head2b}</span></span></span>
        </h1>

        <div className="hero-prompt hero-reveal mt-7">
          <span className="chev">&gt;_</span>
          <span className="typed" ref={typedRef} />
          <span className="hero-caret" />
        </div>

        <p className="hero-sub hero-reveal mt-6 max-w-[46ch] text-lg sm:text-xl text-white/80 leading-relaxed">
          {t.subA}
          <b className="font-semibold text-white">{t.subFiable}</b>{t.subB}
          <b className="font-semibold text-white">{t.subJargon}</b>{t.subC}
        </p>

        <p
          className="hero-meta hero-reveal mt-4 max-w-[52ch] text-sm text-white/60"
        >
          {t.meta}
        </p>

        {/* One primary action; training is the secondary path; WhatsApp a quiet direct line */}
        <div className="hero-cta hero-reveal mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-4 items-stretch sm:items-center">
          <a href={CONTACT_URL} onClick={handleNavClick} onPointerEnter={warmOn} onPointerLeave={warmOff}>
            <Button size="lg" className="w-full sm:w-auto text-base">
              {t.quote}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </a>

          <Link to={lp('/formations')} onClick={handleNavClick}>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-white/40 bg-white/5 text-white hover:bg-white hover:text-primary backdrop-blur-sm text-base"
            >
              {t.seeTraining}
            </Button>
          </Link>

          <a
            href={whatsappUrl(locale)}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center justify-center gap-2 rounded-full py-2 text-sm font-medium text-white/75 transition-colors duration-fast hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <MessageCircle className="h-4 w-4 text-green-400" aria-hidden="true" />
            {t.whatsapp}
            <span className="sr-only">{t.newTab}</span>
          </a>
        </div>
        </div>

        {/* Below 1180px the report and its answer get their own space under the copy */}
        <div ref={slotRef} className="hero-field-slot" aria-hidden="true" />
      </div>
    </section>
  );
};

export default HeroSection;
