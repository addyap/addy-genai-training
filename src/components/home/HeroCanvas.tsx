import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Mail, Play, Sparkles, Table2, Users } from 'lucide-react';
import './heroCanvas.css';
import { AGENT_HUE, BOARD, type AgentId, type CanvasCopy, type Tile } from './heroCanvas.data';

/**
 * The hero's living canvas. Four AI agents (text, visuals, data, voice & flows) build a
 * board of real work at once, on a tilted 3D plane that follows the pointer: each piece
 * starts as a measured wireframe, its agent's cursor draws the frame, then the content
 * arrives (a poster resolves out of noise, bars grow, lines write, a waveform speaks).
 * The prompt box beside the headline types each instruction as it starts. Once the board
 * is full, pieces keep being remade one at a time. All DOM: real, crisp text.
 * Reduced motion: the finished board, still. Prerender: the finished board.
 */

export type Phase = 'idle' | 'wire' | 'fill' | 'done';
interface Cursor { x: number; y: number; on: boolean; fast: boolean }
const AGENTS: AgentId[] = ['text', 'visual', 'data', 'voice'];

const START = 450;     // first piece
const GAP = 620;       // between pieces
const WIRE_MS = 560;   // frame drawn, then content
const FILL_MS = 1500;  // content arriving
const REMAKE_MS = 2900;

export const HeroPrompt = ({ label, prompt }: { label: string; prompt: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = prompt; return; }
    let i = 0;
    el.textContent = '';
    const id = window.setInterval(() => {
      i += 1;
      el.textContent = prompt.slice(0, i);
      if (i >= prompt.length) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [prompt]);
  return (
    <div className="hero-composer" aria-hidden="true">
      <span className="lbl">{label}</span>
      <span className="row">
        <span className="chev">›</span>
        <span className="txt"><span ref={ref}>{prompt}</span><span className="caret" /></span>
        <span className="send"><ArrowUp className="h-4 w-4" strokeWidth={2.5} /></span>
      </span>
    </div>
  );
};

const HeroCanvas = ({ copy, onPrompt }: { copy: CanvasCopy; onPrompt: (p: string) => void }) => {
  const tiles = copy.tiles;
  const [phase, setPhase] = useState<Phase[]>(() => tiles.map(() => 'done'));
  const [live, setLive] = useState(false);
  const [cursors, setCursors] = useState<Record<AgentId, Cursor>>(() => ({
    text: { x: 420, y: 330, on: false, fast: false },
    visual: { x: 110, y: 200, on: false, fast: false },
    data: { x: 750, y: 140, on: false, fast: false },
    voice: { x: 750, y: 480, on: false, fast: false },
  }));
  const wrapRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const onPromptRef = useRef(onPrompt);
  onPromptRef.current = onPrompt;

  // ---- fit the board to its box ----
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => {
      const s = Math.min(wrap.clientWidth / BOARD.w, wrap.clientHeight / BOARD.h);
      wrap.style.setProperty('--s', String(Math.max(0.3, s)));
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // ---- the build, then the endless remake ----
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setLive(true);
    if (reduce) return;

    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => { timers.push(window.setTimeout(fn, ms)); };
    const setTile = (i: number, p: Phase) => setPhase((prev) => prev.map((v, k) => (k === i ? p : v)));
    const moveCursor = (a: AgentId, c: Partial<Cursor>) => setCursors((prev) => ({ ...prev, [a]: { ...prev[a], ...c } }));

    const build = (i: number, t0: number) => {
      const t = tiles[i];
      at(t0, () => {
        setTile(i, 'wire');
        onPromptRef.current(t.prompt);
        moveCursor(t.agent, { x: t.x, y: t.y, on: true, fast: false });
      });
      at(t0 + 160, () => moveCursor(t.agent, { x: t.x + t.w, y: t.y + t.h, fast: false }));
      at(t0 + WIRE_MS, () => {
        setTile(i, 'fill');
        moveCursor(t.agent, { x: t.x + t.w * 0.62, y: t.y + t.h * 0.55, fast: true });
      });
      at(t0 + WIRE_MS + FILL_MS, () => setTile(i, 'done'));
    };

    setPhase(tiles.map(() => 'idle'));
    tiles.forEach((_, i) => build(i, START + i * GAP));

    // remake one piece at a time while the hero is on screen
    let onScreen = true, last = -1;
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; });
    io.observe(wrap);
    const firstDone = START + tiles.length * GAP + WIRE_MS + FILL_MS;
    const remake = () => {
      if (onScreen && !document.hidden) {
        let i = Math.floor(Math.random() * tiles.length);
        if (i === last) i = (i + 1) % tiles.length;
        last = i;
        build(i, 0);
      }
      at(REMAKE_MS, remake);
    };
    at(firstDone + 800, remake);
    // agents rest away from the work once the board is full
    at(firstDone, () => AGENTS.forEach((a) => moveCursor(a, { on: false })));

    return () => { timers.forEach(clearTimeout); io.disconnect(); };
  }, [tiles]);

  // ---- the board follows the pointer ----
  useEffect(() => {
    const board = boardRef.current;
    if (!board || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0, running = false;
    const loop = () => {
      x += (tx - x) * 0.06; y += (ty - y) * 0.06;
      board.style.setProperty('--px', x.toFixed(4));
      board.style.setProperty('--py', y.toFixed(4));
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.001) raf = requestAnimationFrame(loop);
      else running = false;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!running) { running = true; raf = requestAnimationFrame(loop); }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={wrapRef} className={`hero-canvas${live ? ' is-live' : ''}`} aria-hidden="true">
      <div ref={boardRef} className="hc-board" style={{ width: BOARD.w, height: BOARD.h }}>
        {tiles.map((t, i) => (
          <TileView key={t.kind} t={t} phase={phase[i]} copy={copy} />
        ))}
        {AGENTS.map((a) => (
          <div
            key={a}
            className={`hc-cursor${cursors[a].on ? ' is-on' : ''}${cursors[a].fast ? ' is-fast' : ''}`}
            style={{ transform: `translate3d(${cursors[a].x}px, ${cursors[a].y}px, 120px)`, '--hue': AGENT_HUE[a] } as React.CSSProperties}
          >
            <svg viewBox="0 0 16 16" width="18" height="18"><path d="M1 1l5.2 13.4 2-5.6 5.6-2z" /></svg>
            <span>{copy.agents[a]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const TileView = ({ t, phase, copy, bodyStyle }: { t: Tile; phase: Phase; copy: CanvasCopy; bodyStyle?: React.CSSProperties }) => (
  <div
    className={`hc-tile is-${t.kind} is-${phase}`}
    style={{
      left: t.x, top: t.y, width: t.w, height: t.h,
      '--z': `${t.z}px`, '--hue': AGENT_HUE[t.agent],
    } as React.CSSProperties}
  >
    <span className="hc-dim">{t.kind} · {t.w}×{t.h}</span>
    <div className="hc-body" style={bodyStyle}>{renderBody(t, copy)}</div>
  </div>
);

function renderBody(t: Tile, c: CanvasCopy) {
  switch (t.kind) {
    case 'poster':
      return (
        <div className="hc-art is-sunset">
          <span className="sun" /><span className="hill" /><span className="sea" />
          <span className="glint g1" /><span className="glint g2" /><span className="glint g3" />
          <span className="ttl">{c.poster.title}</span>
          <span className="meta">{c.poster.meta}</span>
          <span className="noise" />
        </div>
      );
    case 'email':
      return (
        <div className="hc-email">
          <div className="f"><Mail className="h-3.5 w-3.5" /><b>{c.email.to}</b></div>
          <div className="f s">{c.email.subject}</div>
          {c.email.lines.map((l, i) => <p key={l} className="ln" style={{ '--i': i } as React.CSSProperties}>{l}</p>)}
        </div>
      );
    case 'chart':
      return (
        <div className="hc-chart">
          <span className="ttl">{c.chart.title}</span>
          <div className="bars">
            {[42, 61, 55, 86].map((h, i) => (
              <span key={i} className="bar" style={{ '--h': `${h}%`, '--i': i } as React.CSSProperties}><i>{c.chart.labels[i]}</i></span>
            ))}
          </div>
        </div>
      );
    case 'slide':
      return (
        <div className="hc-slide">
          <span className="kick"><Users className="h-3.5 w-3.5" />{c.slide.title}</span>
          <ol>
            {c.slide.steps.map((s, i) => <li key={s} style={{ '--i': i } as React.CSSProperties}><span>{i + 1}</span>{s}</li>)}
          </ol>
        </div>
      );
    case 'voice':
      return (
        <div className="hc-voice">
          <span className="play"><Play className="h-4 w-4" fill="currentColor" /></span>
          <div className="wave">
            {Array.from({ length: 34 }, (_, i) => (
              <i key={i} style={{ '--i': i, '--a': `${28 + ((i * 37) % 64)}%` } as React.CSSProperties} />
            ))}
          </div>
          <span className="lbl">{c.voice.label}</span>
        </div>
      );
    case 'variants':
      return (
        <div className="hc-variants">
          <div className="grid">
            {[0, 1, 2, 3].map((i) => <span key={i} className={`v v${i}`} style={{ '--i': i } as React.CSSProperties} />)}
          </div>
          <span className="lbl"><Sparkles className="h-3 w-3" />{c.variants.label}</span>
        </div>
      );
    case 'sheet':
      return (
        <div className="hc-sheet">
          <div className="fx"><i>fx</i>{c.sheet.formula}</div>
          <div className="rows">
            {c.sheet.rows.map(([a, b], i) => (
              <span key={a} className="r"><span>{a}</span><b style={{ '--i': i } as React.CSSProperties}>{b}</b></span>
            ))}
          </div>
        </div>
      );
    case 'flow':
      return (
        <div className="hc-flow">
          <div className="line">
            <span className="n"><Mail className="h-3.5 w-3.5" />{c.flow.nodes[0]}</span>
            <span className="w"><i /></span>
            <span className="n ai"><Sparkles className="h-3.5 w-3.5" />{c.flow.nodes[1]}</span>
            <span className="w w2"><i /></span>
            <span className="n"><Table2 className="h-3.5 w-3.5" />{c.flow.nodes[2]}</span>
          </div>
          <span className="st"><span className="dot" />{c.flow.status}</span>
        </div>
      );
  }
}

export default HeroCanvas;
