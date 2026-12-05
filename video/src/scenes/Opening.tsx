import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Constellation, Stage } from "../Backdrop";
import { C, clamp, EASE_OUT, EASE_UI, FONT, type Copy } from "../brand";

/** 0–5 s: a plain instruction types itself while the noise starts to gather. */
export const Opening: React.FC<{ copy: Copy }> = ({ copy }) => {
  const frame = useCurrentFrame();
  const typed = Math.round(interpolate(frame, [20, 110], [0, copy.prompt.length], clamp));
  const caretOn = Math.floor(frame / 15) % 2 === 0 || typed < copy.prompt.length;
  const conv = interpolate(frame, [20, 150], [0, 0.55], { ...clamp, easing: EASE_OUT });

  return (
    <Stage glowX={50}>
      <Constellation conv={conv} cx={960} cy={540} radius={430} frame={frame} opacity={0.75} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 56 }}>
        <div
          style={{
            fontFamily: FONT.body, fontWeight: 600, fontSize: 30, letterSpacing: "0.16em", textTransform: "uppercase",
            color: "rgba(250,248,245,0.85)", display: "flex", alignItems: "center", gap: 18,
            opacity: interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: EASE_UI }),
            translate: interpolate(frame, [0, 24], ["0px 24px", "0px 0px"], { ...clamp, easing: EASE_OUT }),
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: 6, background: C.amber }} />
          {copy.kicker}
        </div>
        <div
          style={{
            fontFamily: FONT.mono, fontSize: 42, color: C.white, padding: "34px 48px", borderRadius: 28, whiteSpace: "nowrap",
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)",
            boxShadow: "0 30px 80px -30px rgba(0,0,0,0.6)", maxWidth: 1720,
            opacity: interpolate(frame, [8, 26], [0, 1], { ...clamp, easing: EASE_UI }),
            scale: interpolate(frame, [8, 34], [0.96, 1], { ...clamp, easing: EASE_OUT }),
          }}
        >
          <span style={{ color: C.violetSoft, marginRight: 24 }}>&gt;_</span>
          {copy.prompt.slice(0, typed)}
          <span style={{ display: "inline-block", width: 4, height: 54, marginLeft: 8, verticalAlign: "-8px", background: C.amber, opacity: caretOn ? 1 : 0 }} />
        </div>
      </div>
    </Stage>
  );
};
