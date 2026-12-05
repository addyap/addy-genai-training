import React, { useState } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../Backdrop";
import { Field } from "../Field";
import type { FieldLayout } from "../../../src/components/home/heroField";
import { C, clamp, EASE_OUT, EASE_UI, FONT, type Copy } from "../brand";

/** Frame at which the instruction is "sent". */
const SENT = 66;
export const INTELLIGENCE_DURATION = 210;

/**
 * 5–12 s: the report the instruction named (forty pages) assembles, then evaporates;
 * what matters streams, line after line, into the five-point answer. Same renderer as
 * the site's hero.
 */
export const Intelligence: React.FC<{ copy: Copy }> = ({ copy }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [layout, setLayout] = useState<FieldLayout | null>(null);
  const line = (delay: number) => ({
    opacity: interpolate(frame, [delay, delay + 20], [0, 1], clamp),
    translate: interpolate(frame, [delay, delay + 36], ["0px 70px", "0px 0px"], { ...clamp, easing: EASE_OUT }),
  });
  const label = (from: number, to?: number) => ({
    opacity: to === undefined
      ? interpolate(frame, [from, from + 14], [0, 1], { ...clamp, easing: EASE_UI })
      : interpolate(frame, [from, from + 14, to, to + 14], [0, 1, 1, 0], { ...clamp, easing: EASE_UI }),
  });

  return (
    <Stage glowX={72}>
      <Field
        lines={copy.answer}
        region={{ x: 1110, y: 170, w: 690, h: 740 }}
        build={interpolate(frame, [4, 58], [0, 1], { ...clamp, easing: EASE_UI })}
        flow={(frame - SENT) / fps}
        onLayout={setLayout}
      />
      {layout && (
        <>
          <div style={{ position: "absolute", left: layout.deckBottom.x, top: layout.deckBottom.y + 6, fontFamily: FONT.mono, fontSize: 24, color: "rgba(220,212,255,0.62)", ...label(10, SENT) }}>
            {copy.deckLabel}
          </div>
          <div
            style={{
              position: "absolute", left: layout.answerTop.x, top: layout.answerTop.y - layout.answerFont * 1.25,
              fontFamily: FONT.body, fontWeight: 600, fontSize: 22, letterSpacing: "0.16em", textTransform: "uppercase",
              color: "rgba(250,244,230,0.82)", display: "flex", alignItems: "center", gap: 14, ...label(SENT + 34),
            }}
          >
            <span style={{ width: 10, height: 10, borderRadius: 5, background: C.amber }} />
            {copy.answerLabel}
          </div>
        </>
      )}
      <div style={{ position: "absolute", left: 140, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 26, color: "rgba(255,255,255,0.8)", marginBottom: 44, ...label(2) }}>
          <span style={{ color: C.violetSoft, marginRight: 16 }}>&gt;_</span>
          {copy.prompt}
        </div>
        <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 112, lineHeight: 0.98, letterSpacing: "-0.03em", color: C.white }}>
          <div style={{ overflow: "hidden", paddingBottom: 14 }}><div style={line(SENT + 40)}>{copy.head1}</div></div>
          <div style={{ overflow: "hidden", paddingBottom: 14 }}>
            <div
              style={{
                ...line(SENT + 48),
                background: `linear-gradient(100deg, #C9BBFF, ${C.violetSoft} 40%, ${C.amber})`,
                WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
              }}
            >
              {copy.head2}
            </div>
          </div>
        </div>
      </div>
    </Stage>
  );
};
