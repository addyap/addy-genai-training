import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
// The very renderer the site's hero runs (src/components/home/heroField.ts), driven
// frame by frame here, so the film and the page tell the same story the same way.
import { createHeroField, type FieldLayout, type FieldRegion, type HeroField } from "../../src/components/home/heroField";

export const Field: React.FC<{
  lines: string[];
  region: FieldRegion;
  /** Report assembly, 0..1, at this frame. */
  build: number;
  /** Seconds since "sent" at this frame (negative: not yet). */
  flow: number;
  width?: number;
  height?: number;
  ambient?: number;
  fade?: number;
  /** Where the answer and the report ended up, for labels. */
  onLayout?: (l: FieldLayout) => void;
}> = ({ lines, region, build, flow, width, height, ambient = 700, fade = 1, onLayout }) => {
  const frame = useCurrentFrame();
  const { fps, width: vw, height: vh } = useVideoConfig();
  const W = width ?? vw, H = height ?? vh;
  const ref = useRef<HTMLCanvasElement>(null);
  const field = useRef<HeroField | null>(null);
  const [handle] = useState(() => delayRender("particle field"));
  const [ready, setReady] = useState(false);
  const released = useRef(false);

  useEffect(() => {
    let live = true;
    document.fonts.load('700 40px "Bricolage Grotesque"').then(() => {
      if (!live || !ref.current) return;
      const f = createHeroField(ref.current, { dpr: 1, preserveDrawingBuffer: true });
      if (!f) throw new Error("WebGL2 is required to render the particle field (render with --gl=angle).");
      const L = f.layout({ width: W, height: H, region, lines, ambient }); onLayout?.(L);
      field.current = f;
      setReady(true);
    });
    return () => { live = false; field.current?.dispose(); field.current = null; };
    // the layout is fixed for a composition
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const draw = () => {
    field.current?.draw({
      time: frame / fps,
      build,
      flow,
      pointer: { x: -9999, y: -9999, on: 0 },
      tilt: { x: 0, y: 0 },
      scroll: 0,
      warm: 0,
      fade,
    });
  };
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useLayoutEffect(() => {
    drawRef.current();
    // let Remotion take the frame only once the field has really drawn into it
    if (ready && !released.current) { released.current = true; requestAnimationFrame(() => continueRender(handle)); }
  }, [frame, fps, build, flow, fade, ready, handle]);

  return <canvas ref={ref} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />;
};
