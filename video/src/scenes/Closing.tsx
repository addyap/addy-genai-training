import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Stage } from "../Backdrop";
import { CANVAS } from "../../../src/components/home/heroCanvas.data";
import { Aurora, Board } from "../Board";
import { C, clamp, EASE_OUT, EASE_UI, FONT, type Copy } from "../brand";

const rise = (frame: number, delay: number, dist = 40) => ({
  opacity: interpolate(frame, [delay, delay + 16], [0, 1], { ...clamp, easing: EASE_UI }),
  translate: interpolate(frame, [delay, delay + 30], [`0px ${dist}px`, "0px 0px"], { ...clamp, easing: EASE_OUT }),
});

const Eyebrow: React.FC<{ frame: number; children: React.ReactNode }> = ({ frame, children }) => (
  <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 28, letterSpacing: "0.16em", textTransform: "uppercase", color: C.amber, ...rise(frame, 0, 20) }}>
    {children}
  </div>
);

/** Proof: tools built with AI. */
export const Proof: React.FC<{ copy: Copy }> = ({ copy }) => {
  const frame = useCurrentFrame();
  return (
    <Stage glowX={50}>
      <div style={{ position: "absolute", inset: "0 140px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Eyebrow frame={frame}>{copy.proofEyebrow}</Eyebrow>
        <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 112, letterSpacing: "-0.03em", lineHeight: 1, color: C.white, margin: "28px 0 30px", ...rise(frame, 4) }}>
          {copy.proofTitle}
        </div>
        <div style={{ fontFamily: FONT.body, fontSize: 44, lineHeight: 1.35, color: "rgba(255,255,255,0.75)", maxWidth: 1400, marginBottom: 70, ...rise(frame, 10) }}>
          {copy.proofSub}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {copy.proof.map((p, i) => (
            <div
              key={p}
              style={{
                fontFamily: FONT.display, fontWeight: 700, fontSize: 46, color: C.white, padding: "34px 40px", borderRadius: 26,
                background: "linear-gradient(150deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03))", border: "1px solid rgba(255,255,255,0.14)",
                ...rise(frame, 18 + i * 6, 30),
              }}
            >
              <span style={{ display: "inline-block", width: 14, height: 14, borderRadius: 7, background: i % 2 ? C.lavender : C.amber, marginRight: 22, verticalAlign: "middle" }} />
              {p}
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
};

/** Responsible use: three words. */
export const Responsible: React.FC<{ copy: Copy }> = ({ copy }) => {
  const frame = useCurrentFrame();
  return (
    <Stage glowX={50}>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 46 }}>
        <Eyebrow frame={frame}>{copy.responsibleEyebrow}</Eyebrow>
        <div style={{ display: "flex", gap: 70, fontFamily: FONT.display, fontWeight: 800, fontSize: 150, letterSpacing: "-0.03em", color: C.white }}>
          {copy.responsible.map((w, i) => (
            <span key={w} style={{ ...rise(frame, 8 + i * 9, 60), color: i === 1 ? C.lavender : C.white }}>{w}</span>
          ))}
        </div>
        <div style={{ fontFamily: FONT.body, fontSize: 46, color: "rgba(255,255,255,0.75)", ...rise(frame, 36) }}>{copy.responsibleSub}</div>
      </div>
    </Stage>
  );
};

/** End card. No prices: "sur devis". The hero's finished canvas sits above the name. */
export const EndCard: React.FC<{ copy: Copy }> = ({ copy }) => {
  const frame = useCurrentFrame();
  return (
    <Stage glowX={50}>
      <Aurora frame={frame} opacity={0.55} />
      <Board copy={CANVAS[copy.locale]} frame={frame} start={-400} cx={960} cy={300} scale={0.62} rotX={30} rotY={-8} rotZ={2}
        opacity={interpolate(frame, [0, 24], [0, 1], { ...clamp, easing: EASE_UI })} />      <div style={{ position: "absolute", left: 0, right: 0, top: 600, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 104, letterSpacing: "-0.03em", color: C.white, ...rise(frame, 10) }}>Antony Addy</div>
        <div style={{ fontFamily: FONT.body, fontSize: 38, color: "rgba(255,255,255,0.82)", marginTop: 14, ...rise(frame, 16) }}>{copy.endRole}</div>
        <div style={{ fontFamily: FONT.body, fontSize: 30, color: "rgba(255,255,255,0.6)", marginTop: 12, ...rise(frame, 20) }}>{copy.endMeta}</div>
        <div style={{ display: "flex", gap: 22, marginTop: 40, ...rise(frame, 28) }}>
          <span style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 34, color: C.white, padding: "18px 36px", borderRadius: 999, background: C.violet }}>{copy.endCta}</span>
          <span style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 34, color: C.navy, padding: "18px 36px", borderRadius: 999, background: C.cream }}>{copy.url}</span>
        </div>
      </div>
    </Stage>
  );
};
