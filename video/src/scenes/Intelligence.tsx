import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CANVAS } from "../../../src/components/home/heroCanvas.data";
import { Aurora, Board, boardDone, currentPrompt } from "../Board";
import { C, clamp, EASE_OUT, EASE_UI, FONT, type Copy } from "../brand";

/** Frame the first piece starts. */
const START = 18;
export const INTELLIGENCE_DURATION = 210;

/**
 * 5–12 s: the site's living canvas. Four AI agents build eight pieces of real work at
 * once (poster, email, chart, slide, voice-over, variants, sheet, automation) while the
 * prompt box types each instruction; the camera drifts across the board. Same tiles and
 * styles as the site's hero.
 */
export const Intelligence: React.FC<{ copy: Copy }> = ({ copy }) => {
  const frame = useCurrentFrame();
  const canvas = CANVAS[copy.locale];
  const end = INTELLIGENCE_DURATION;
  const line = (delay: number) => ({
    opacity: interpolate(frame, [delay, delay + 20], [0, 1], clamp),
    translate: interpolate(frame, [delay, delay + 36], ["0px 70px", "0px 0px"], { ...clamp, easing: EASE_OUT }),
  });
  const typed = currentPrompt(canvas, frame, START) || (frame < START ? "" : canvas.tiles[canvas.tiles.length - 1].prompt);
  const allDone = frame >= boardDone(canvas.tiles.length, START);

  return (
    <AbsoluteFill style={{ background: "radial-gradient(120% 120% at 70% 40%, #141a46 0%, #0a0d24 55%, #070919 100%)", overflow: "hidden" }}>
      <Aurora frame={frame} />
      <Board
        copy={canvas}
        frame={frame}
        start={START}
        cx={1330}
        cy={560}
        scale={interpolate(frame, [0, end], [0.98, 1.1], clamp)}
        rotX={interpolate(frame, [0, end], [24, 16], { ...clamp, easing: EASE_UI })}
        rotY={interpolate(frame, [0, end], [-28, -14], { ...clamp, easing: EASE_UI })}
      />
      {/* keep the copy readable over the board */}
      <AbsoluteFill style={{ background: "linear-gradient(90deg, #0a0d24 0%, rgba(10,13,36,0.85) 30%, rgba(10,13,36,0) 46%)" }} />
      <div style={{ position: "absolute", left: 130, top: 0, bottom: 0, width: 760, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 112, lineHeight: 0.98, letterSpacing: "-0.03em", color: C.white }}>
          <div style={{ overflow: "hidden", paddingBottom: 14 }}><div style={line(4)}>{copy.head1}</div></div>
          <div style={{ overflow: "hidden", paddingBottom: 14 }}>
            <div
              style={{
                ...line(12),
                background: `linear-gradient(100deg, #C9BBFF, ${C.violetSoft} 40%, ${C.amber})`,
                WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
              }}
            >
              {copy.head2}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 56, ...line(16) }}>
          <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 20, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginBottom: 14 }}>
            {copy.promptLabel}
          </div>
          <div
            style={{
              display: "flex", alignItems: "center", gap: 18, width: 700, padding: "16px 16px 16px 30px", borderRadius: 999,
              background: "rgba(255,255,255,0.07)", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,0.16), 0 30px 70px -30px rgba(110,80,230,0.9)",
            }}
          >
            <span style={{ color: C.amber, fontWeight: 700, fontSize: 32, fontFamily: FONT.body }}>›</span>
            <span style={{ flex: 1, fontFamily: FONT.body, fontSize: 30, color: C.white, whiteSpace: "nowrap", overflow: "hidden" }}>
              {typed}
              <span style={{ display: "inline-block", width: 3, height: 34, marginLeft: 4, verticalAlign: "-6px", background: C.amber, opacity: allDone && Math.floor(frame / 15) % 2 ? 0 : 1 }} />
            </span>
            <span style={{ width: 54, height: 54, borderRadius: 27, background: C.amber, display: "grid", placeItems: "center", color: C.navy, fontSize: 28, fontWeight: 800 }}>↑</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
