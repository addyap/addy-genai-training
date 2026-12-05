import React from "react";
import { interpolate } from "remotion";
// The site hero's own tiles and their CSS (src/components/home/HeroCanvas.tsx), driven
// here frame by frame instead of by timers, so the film shows the page's living canvas.
import { TileView, type Phase } from "../../src/components/home/HeroCanvas";
import { AGENT_HUE, BOARD, type AgentId, type CanvasCopy, type Tile } from "../../src/components/home/heroCanvas.data";
import { clamp, EASE_OUT, EASE_UI } from "./brand";

export const GAP = 13;   // frames between pieces
const WIRE = 10;         // frame drawn
const FILL = 26;         // content arriving
const AGENTS: AgentId[] = ["text", "visual", "data", "voice"];

export const tileStart = (i: number, start: number) => start + i * GAP;
export const boardDone = (n: number, start: number) => tileStart(n - 1, start) + WIRE + FILL;

const phaseOf = (frame: number, t0: number): { phase: Phase; p: number } => {
  if (frame < t0) return { phase: "idle", p: 0 };
  if (frame < t0 + WIRE) return { phase: "wire", p: (frame - t0) / WIRE };
  if (frame < t0 + WIRE + FILL) return { phase: "fill", p: (frame - t0 - WIRE) / FILL };
  return { phase: "done", p: 1 };
};

/** Each agent's cursor path: to the piece's corner, draws its frame, settles while it fills. */
function cursorFor(agent: AgentId, tiles: Tile[], frame: number, start: number) {
  const mine = tiles.map((t, i) => ({ t, t0: tileStart(i, start) })).filter((x) => x.t.agent === agent);
  const frames: number[] = [];
  const xs: number[] = [];
  const ys: number[] = [];
  const push = (f: number, x: number, y: number) => {
    if (frames.length && f <= frames[frames.length - 1]) return;
    frames.push(f); xs.push(x); ys.push(y);
  };
  mine.forEach(({ t, t0 }, k) => {
    const next = mine[k + 1]?.t0 ?? Infinity;
    const keep = (f: number) => f < next - 8;
    if (k === 0) push(t0 - 10, t.x - 140, t.y - 70);
    push(t0, t.x, t.y);
    if (keep(t0 + WIRE)) push(t0 + WIRE, t.x + t.w, t.y + t.h);
    if (keep(t0 + WIRE + 8)) push(t0 + WIRE + 8, t.x + t.w * 0.62, t.y + t.h * 0.55);
    if (keep(t0 + WIRE + FILL)) push(t0 + WIRE + FILL, t.x + t.w * 0.66, t.y + t.h * 0.6);
  });
  const x = interpolate(frame, frames, xs, { ...clamp, easing: EASE_UI });
  const y = interpolate(frame, frames, ys, { ...clamp, easing: EASE_UI });
  const first = frames[0], last = frames[frames.length - 1];
  const opacity = interpolate(frame, [first, first + 6, last, last + 8], [0, 1, 1, 0], clamp);
  return { x, y, opacity };
}

/** The four agents' colour fields, drifting slowly. */
export const Aurora: React.FC<{ frame: number; opacity?: number }> = ({ frame, opacity = 0.75 }) => {
  const blobs = [
    { h: 256, a: 0.85, x: 58, y: 18 }, { h: 330, a: 0.6, x: 76, y: 52 },
    { h: 168, a: 0.45, x: 50, y: 64 }, { h: 26, a: 0.5, x: 84, y: 10 },
  ];
  return (
    <div style={{ position: "absolute", inset: "-20%", filter: "blur(80px) saturate(1.2)", opacity }}>
      {blobs.map((b, i) => {
        const dx = Math.sin(frame / 70 + i * 1.7) * 5;
        const dy = Math.cos(frame / 85 + i * 2.3) * 4;
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: `${b.x + dx - 23}%`, top: `${b.y + dy - 26}%`, width: "46%", height: "52%",
              borderRadius: "50%", mixBlendMode: "screen",
              background: `radial-gradient(circle, hsl(${b.h} 85% 62% / ${b.a}), transparent 65%)`,
            }}
          />
        );
      })}
    </div>
  );
};

export const Board: React.FC<{
  copy: CanvasCopy;
  frame: number;
  /** Frame the first piece starts (negative: already built). */
  start: number;
  cx: number; cy: number;
  scale: number; rotX: number; rotY: number; rotZ?: number;
  opacity?: number;
}> = ({ copy, frame, start, cx, cy, scale, rotX, rotY, rotZ = 4, opacity = 1 }) => {
  const tiles = copy.tiles;
  return (
    <div
      className="hc-video"
      style={{
        position: "absolute", left: cx, top: cy, width: 0, height: 0, perspective: 1900, opacity,
        ["--ia-amber" as string]: "26 89% 68%",
        ["--ease-out-quart" as string]: "cubic-bezier(0.25, 1, 0.5, 1)",
        ["--ease-out-expo" as string]: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* frames are rendered one by one: no CSS clocks, the frame drives everything */}
      <style>{`.hc-video *, .hc-video *::before, .hc-video *::after { animation: none !important; transition: none !important; }`}</style>
      <div
        style={{
          position: "absolute", left: -BOARD.w / 2, top: -BOARD.h / 2, width: BOARD.w, height: BOARD.h,
          transformStyle: "preserve-3d", fontFamily: "Inter, system-ui, sans-serif",
          transform: `scale(${scale}) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
        }}
      >
        {tiles.map((t, i) => {
          const { phase, p } = phaseOf(frame, tileStart(i, start));
          const e = EASE_OUT(p);
          const visual = t.kind === "poster" || t.kind === "variants";
          const bodyStyle: React.CSSProperties | undefined = phase === "fill"
            ? visual
              ? { filter: `blur(${(1 - e) * 18}px) saturate(${0.3 + e * 0.7})` }
              : { clipPath: `inset(0 ${(1 - e) * 100}% 0 0)`, filter: `blur(${(1 - e) * 4}px)` }
            : undefined;
          return <TileView key={t.kind} t={t} phase={phase} copy={copy} bodyStyle={bodyStyle} />;
        })}
        {AGENTS.map((a) => {
          const c = cursorFor(a, tiles, frame, start);
          return (
            <div
              key={a}
              className="hc-cursor is-on"
              style={{ transform: `translate3d(${c.x}px, ${c.y}px, 120px)`, opacity: c.opacity, ["--hue" as string]: AGENT_HUE[a] }}
            >
              <svg viewBox="0 0 16 16" width="18" height="18"><path d="M1 1l5.2 13.4 2-5.6 5.6-2z" /></svg>
              <span>{copy.agents[a]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** The instruction for the piece being made, typed as it starts. */
export const currentPrompt = (copy: CanvasCopy, frame: number, start: number) => {
  let i = -1;
  copy.tiles.forEach((_, k) => { if (frame >= tileStart(k, start)) i = k; });
  if (i < 0) return "";
  const full = copy.tiles[i].prompt;
  return full.slice(0, Math.max(0, Math.floor((frame - tileStart(i, start)) * 2.4)));
};
