import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, Check, RotateCcw } from 'lucide-react';
import type { Block, Scenario, StudioCopy } from './heroStudio.data';

/**
 * The hero's studio: a sentence goes in and the interface designs its answer in front
 * of you. The AI cursor lays out the document as wireframe blocks (with their real
 * measurements), writes into them word by word, checks the result, and the page
 * itself re-tints to the use case. All of it is real, selectable DOM text: no canvas,
 * no video, crisp on every screen. One use case per team; it cycles on its own until
 * someone picks a team. Reduced motion: each case is shown finished.
 */

const ROLE: Record<Block['kind'], string> = {
  meta: 'caption', field: 'field', title: 'h2', sub: 'h3', text: 'p', item: 'li', tags: 'tags',
};
const WRITTEN = new Set<Block['kind']>(['title', 'sub', 'text', 'item']);
const HOLD = 5600;      // finished artifact stays this long before the next team
const FINAL = 1e9;      // "long after the end": the finished state
const CHAR_MS = 18;
const WORD_MS = 34;

/** Layout effect in the browser, plain effect in the prerender (it never runs there). */
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const words = (s: string) => s.split(/\s+/).filter(Boolean);
/** What the block shows as words: a field shows its value (the label is static). */
const blockWords = (b: Block) => words(b.kind === 'field' ? b.text.split('|')[1] ?? '' : b.text);

function timeline(s: Scenario) {
  const typeStart = 350;
  const typeEnd = typeStart + s.prompt.length * CHAR_MS;
  const send = typeEnd + 320;
  const structStart = send + 260;
  const appear = s.blocks.map((_, i) => structStart + i * 110);
  const structEnd = structStart + s.blocks.length * 110 + 300;
  let t = structEnd;
  const write = s.blocks.map((b) => {
    const n = blockWords(b).length;
    const start = t;
    t = start + n * WORD_MS + 70;
    return { start, n };
  });
  const writeEnd = t;
  const verify = writeEnd + 200;
  const checksAt = s.checks.map((_, i) => verify + 250 + i * 260);
  const done = verify + 250 + s.checks.length * 260 + 300;
  return { typeStart, typeEnd, send, appear, structEnd, write, writeEnd, verify, checksAt, done };
}

const HeroStudio = ({ copy }: { copy: StudioCopy }) => {
  const scenarios = copy.scenarios;
  const [idx, setIdx] = useState(0);
  const [e, setE] = useState(FINAL); // SSR and no-JS: the first case, finished
  const [live, setLive] = useState(false);
  const [auto, setAuto] = useState(true);

  const s = scenarios[idx];
  const tl = useMemo(() => timeline(s), [s]);
  const wordCount = useMemo(
    () => s.blocks.filter((b) => WRITTEN.has(b.kind)).reduce((n, b) => n + words(b.text).length, 0),
    [s],
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const checksRef = useRef<HTMLDivElement>(null);
  const clock = useRef({ e: FINAL, idx: 0, auto: true, reduce: false });

  // ---- the clock: runs only while the studio is on screen and the tab is visible ----
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const c = clock.current;
    c.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let quick = false;
    try {
      quick = sessionStorage.getItem('hero-seen') === '1';
      sessionStorage.setItem('hero-seen', '1');
    } catch { /* storage blocked: play from the start */ }
    c.e = c.reduce || quick ? FINAL : 0;
    setE(c.e);
    setLive(true);
    if (c.reduce) return;

    // a returning visitor sees the finished case, then the cycle carries on
    let holdFrom = quick ? performance.now() : 0;
    let raf = 0, running = false, onScreen = true, last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(now - last, 250);
      last = now;
      const cur = timeline(scenarios[c.idx]);
      if (c.e < FINAL) c.e += dt;
      const finishedFor = c.e >= FINAL ? (holdFrom ? now - holdFrom : 0) : c.e - cur.done;
      if (c.auto && finishedFor > HOLD) {
        c.idx = (c.idx + 1) % scenarios.length;
        c.e = 0;
        holdFrom = 0;
        setIdx(c.idx);
      }
      setE(c.e);
      if (running) raf = requestAnimationFrame(frame);
    };
    const sync = () => {
      const should = onScreen && !document.hidden;
      if (should && !running) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
      if (!should && running) { running = false; cancelAnimationFrame(raf); }
    };
    const io = new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; sync(); });
    io.observe(root);
    document.addEventListener('visibilitychange', sync);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [scenarios]);

  // ---- the page takes the use case's colour ----
  useEffect(() => {
    rootRef.current?.closest<HTMLElement>('.hero-stage')?.style.setProperty('--hue', String(s.hue));
  }, [s.hue]);

  const pick = (i: number) => {
    const c = clock.current;
    c.auto = false;
    c.idx = i;
    c.e = c.reduce ? FINAL : 0;
    setAuto(false);
    setIdx(i);
    setE(c.e);
  };

  // ---- phase ----
  const step = e < tl.send ? 0 : e < tl.structEnd ? 1 : e < tl.writeEnd ? 2 : e < tl.done ? 3 : 4;
  const typed = s.prompt.slice(0, Math.max(0, Math.min(s.prompt.length, Math.floor((e - tl.typeStart) / CHAR_MS))));
  const sending = e >= tl.send - 120 && e < tl.send + 380;
  const designing = step === 1 || step === 2;
  // the block being worked on: the last one laid out, then the one being written
  let active = -1;
  if (step === 1) tl.appear.forEach((a, i) => { if (e >= a) active = i; });
  if (step === 2) tl.write.forEach((w, i) => { if (e >= w.start) active = i; });

  // ---- the AI cursor and the live measurements, written straight to the DOM ----
  useIsoLayoutEffect(() => {
    const paper = paperRef.current, cur = cursorRef.current;
    if (!paper || !cur) return;
    const p = paper.getBoundingClientRect();
    paper.querySelectorAll<HTMLElement>('[data-b]').forEach((el) => {
      const tag = el.querySelector<HTMLElement>('.studio-dim');
      if (tag) tag.textContent = `${ROLE[s.blocks[Number(el.dataset.b)].kind]} · ${Math.round(el.offsetWidth)}×${Math.round(el.offsetHeight)}`;
    });
    const show = step > 0 && step < 4;
    let x = p.width - 40, y = 18, fast = false;
    if (active >= 0) {
      const el = paper.querySelector<HTMLElement>(`[data-b="${active}"]`);
      if (el) {
        const r = el.getBoundingClientRect();
        if (step === 1) { x = r.right - p.left; y = r.bottom - p.top; }
        else {
          const shown = paper.querySelectorAll<HTMLElement>(`[data-b="${active}"] .w.is-on`);
          const lastW = shown[shown.length - 1];
          const wr = (lastW ?? el).getBoundingClientRect();
          x = (lastW ? wr.right : wr.left) - p.left;
          y = wr.bottom - p.top;
          fast = true;
        }
      }
    } else if (step === 3 && checksRef.current) {
      const on = checksRef.current.querySelectorAll<HTMLElement>('.is-on');
      const r = (on[on.length - 1] ?? checksRef.current).getBoundingClientRect();
      x = r.right - p.left; y = r.bottom - p.top;
    }
    cur.style.transitionDuration = fast ? '110ms' : '420ms';
    cur.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    cur.style.opacity = show ? '1' : '0';
  });

  const renderWords = (b: Block, i: number) => {
    const list = blockWords(b);
    const shown = e >= tl.write[i].start ? Math.min(list.length, Math.floor((e - tl.write[i].start) / WORD_MS) + 1) : 0;
    return list.map((w, k) => (
      <Fragment key={k}>
        <span className={`w${k < shown ? ' is-on' : ''}`}>{w}</span>{k < list.length - 1 ? ' ' : ''}
      </Fragment>
    ));
  };

  const renderBlock = (b: Block, i: number) => {
    const shown = e >= tl.appear[i];
    const cls = [
      'studio-block',
      `is-${b.kind}`,
      shown ? 'is-shown' : '',
      i === active ? 'is-active' : '',
    ].join(' ');
    let body: React.ReactNode;
    if (b.kind === 'field') {
      const [label] = b.text.split('|');
      body = s.frame === 'post'
        ? (<><span className="studio-avatar" /><span className="studio-who"><b>{label}</b> · {renderWords(b, i)}</span></>)
        : (<><span className="studio-label">{label}</span><span>{renderWords(b, i)}</span></>);
    } else {
      body = renderWords(b, i);
    }
    return (
      <div key={`${s.id}-${i}`} data-b={i} className={cls}>
        <span className="studio-dim" aria-hidden="true" />
        <span className="studio-text">{body}</span>
        {b.cite && <span className={`studio-cite${e >= tl.verify + i * 70 ? ' is-on' : ''}`}>{b.cite}</span>}
      </div>
    );
  };

  return (
    <div
      ref={rootRef}
      className={`studio${live ? ' is-live' : ''}${designing ? ' is-designing' : ''} step-${step}`}
      role="group"
      aria-label={copy.label}
    >
      <div className="studio-top">
        <span className="studio-title"><span className="studio-spark" aria-hidden="true" />{copy.label}</span>
        <ol className="studio-steps" aria-hidden="true">
          {copy.steps.map((label, i) => (
            <li key={label} className={i < step ? 'is-done' : i === step ? 'is-now' : ''}>
              <span className="tick">{i < step ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}</span>
              <span className="lbl">{label}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="studio-tabs">
        {scenarios.map((sc, i) => (
          <button
            key={sc.id}
            type="button"
            aria-pressed={i === idx}
            onClick={() => pick(i)}
            className="studio-tab"
            style={{ '--tab-hue': sc.hue } as React.CSSProperties}
          >
            {sc.tab}
          </button>
        ))}
      </div>

      <div className="studio-composer" aria-hidden="true">
        <span className="studio-typed">
          {typed}
          {step === 0 && <span className="studio-caret" />}
        </span>
        <span className={`studio-send${sending ? ' is-pulse' : ''}${step > 0 ? ' is-sent' : ''}`} title={copy.send}>
          <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
        </span>
      </div>

      <div ref={paperRef} className={`studio-paper is-${s.frame}`} aria-hidden="true">
        <div className="studio-grid" />
        {s.blocks.map(renderBlock)}
        <div ref={checksRef} className="studio-checks">
          {s.checks.map((c, i) => (
            <span key={c} className={`studio-check${e >= tl.checksAt[i] ? ' is-on' : ''}`}>
              <Check className="h-3 w-3" strokeWidth={3} />
              {c.replace('{words}', String(wordCount))}
            </span>
          ))}
        </div>
        <div ref={cursorRef} className="studio-cursor">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M1 1l5.2 13.4 2-5.6 5.6-2z" />
          </svg>
          <span>{copy.agent}</span>
        </div>
      </div>

      {/* The same case for screen readers: the instruction and its finished result */}
      <div className="sr-only">
        <p>{s.prompt}</p>
        {s.blocks.map((b, i) => <p key={i}>{b.text.replace('|', ' : ')}{b.cite ? ` (${b.cite})` : ''}</p>)}
      </div>

      <div className="studio-foot">
        <span>{copy.note}</span>
        {!auto && step === 4 && !clock.current.reduce && (
          <button type="button" className="studio-replay" onClick={() => pick(idx)}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />{copy.replay}
          </button>
        )}
      </div>
    </div>
  );
};

export default HeroStudio;
