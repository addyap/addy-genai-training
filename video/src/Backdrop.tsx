import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { C } from "./brand";

/** Navy stage with the site's soft violet glow. */
export const Stage: React.FC<{ children?: React.ReactNode; glowX?: number }> = ({ children, glowX = 70 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(70% 80% at ${glowX}% 45%, rgba(139,111,214,0.26), transparent 62%),
        radial-gradient(60% 50% at 6% 6%, rgba(85,59,155,0.20), transparent 55%),
        linear-gradient(180deg, ${C.navy}, ${C.navyDeep} 75%)`,
    }}
  >
    {children}
  </AbsoluteFill>
);

const N = 260;
const DOTS = Array.from({ length: N }, (_, i) => {
  const a = random(`a${i}`) * Math.PI * 2;
  const ring = i % 3 === 0;
  const r = ring ? 1 : 0.55 + random(`r${i}`) * 0.5;
  return {
    // scattered "noise" position, in units of the frame
    sx: random(`sx${i}`) * 1.4 - 0.2,
    sy: random(`sy${i}`) * 1.4 - 0.2,
    // ordered position: a tilted ring and a shell around the centre
    ox: Math.cos(a) * r,
    oy: Math.sin(a) * r * (ring ? 0.32 : 0.9),
    amber: i % 9 === 0,
    size: 2 + random(`s${i}`) * 3,
    tw: random(`t${i}`) * Math.PI * 2,
  };
});

/**
 * Particles that move from noise (conv = 0) to order (conv = 1) around a centre:
 * the same story as the site's hero constellation.
 */
export const Constellation: React.FC<{
  conv: number; cx: number; cy: number; radius: number; frame: number; opacity?: number;
}> = ({ conv, cx, cy, radius, frame, opacity = 1 }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity }}>
    {DOTS.map((d, i) => {
      const x = (d.sx * 1920) * (1 - conv) + (cx + d.ox * radius) * conv;
      const y = (d.sy * 1080) * (1 - conv) + (cy + d.oy * radius) * conv;
      const tw = 0.55 + 0.45 * Math.sin(d.tw + frame * 0.06);
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={d.size * (0.6 + tw * 0.4)}
          fill={d.amber ? C.amber : C.lavender}
          opacity={(0.25 + conv * 0.45) * tw}
        />
      );
    })}
  </svg>
);

/** The Blender render of the hero sculpture (design/blender/hero_core.py). */
export const Sculpture: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => (
  <Img src={staticFile("sculpture.webp")} style={{ width: size, height: size, position: "absolute", ...style }} />
);
