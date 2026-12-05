import React from "react";
import { interpolate, Series, useCurrentFrame } from "remotion";
import { Stage } from "../Backdrop";
import { C, clamp, EASE_OUT, EASE_UI, FONT, type Copy } from "../brand";

const SKILL_FRAMES = 90;

const rise = (frame: number, delay: number, dist = 40) => ({
  opacity: interpolate(frame, [delay, delay + 16], [0, 1], { ...clamp, easing: EASE_UI }),
  translate: interpolate(frame, [delay, delay + 30], [`0px ${dist}px`, "0px 0px"], { ...clamp, easing: EASE_OUT }),
});

const Panel: React.FC<{ children: React.ReactNode; frame: number }> = ({ children, frame }) => (
  <div
    style={{
      position: "absolute", right: 140, top: 230, width: 760, height: 620, borderRadius: 36, padding: 56,
      background: "linear-gradient(160deg, rgba(255,255,255,0.09), rgba(255,255,255,0.03))",
      border: "1px solid rgba(255,255,255,0.14)", boxShadow: "0 40px 120px -40px rgba(0,0,0,0.7)",
      ...rise(frame, 4, 60), boxSizing: "border-box",
    }}
  >
    {children}
  </div>
);

const ChatVisual: React.FC<{ frame: number; copy: Copy }> = ({ frame, copy }) => (
  <>
    <div style={{ fontFamily: FONT.mono, fontSize: 26, color: "rgba(255,255,255,0.55)", marginBottom: 34 }}>&gt;_ {copy.prompt.slice(0, 34)}…</div>
    {copy.answer.map((a, i) => (
      <div key={a} style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 26, fontFamily: FONT.body, fontSize: 38, color: C.white, ...rise(frame, 16 + i * 8, 20) }}>
        <span style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: 30, color: C.amber, width: 36 }}>{i + 1}</span>
        {a}
      </div>
    ))}
  </>
);

const VisualVisual: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <div style={{ display: "flex", gap: 22, marginBottom: 46 }}>
      {["#8B6FD6, #F6A463", "#553B9B, #CFC4FA", "#F6A463, #111731"].map((g, i) => (
        <div key={g} style={{ flex: 1, height: 250, borderRadius: 22, background: `linear-gradient(${140 + i * 40}deg, ${g})`, ...rise(frame, 12 + i * 8, 30) }} />
      ))}
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 9, height: 160 }}>
      {Array.from({ length: 34 }, (_, i) => (
        <div
          key={i}
          style={{
            flex: 1, borderRadius: 6, background: i % 5 === 0 ? C.amber : C.lavender,
            height: `${18 + 70 * Math.abs(Math.sin(i * 0.7 + frame * 0.18)) * interpolate(frame, [30, 50], [0, 1], clamp)}%`,
            opacity: 0.85,
          }}
        />
      ))}
    </div>
  </>
);

const AgentVisual: React.FC<{ frame: number; copy: Copy }> = ({ frame, copy }) => (
  <>
    <div style={{ fontFamily: FONT.mono, fontSize: 28, color: C.lavender, marginBottom: 40 }}>claude code · audit-agent</div>
    {copy.agentSteps.map((s, i) => {
      const done = frame > 26 + i * 12;
      return (
        <div key={s} style={{ display: "flex", alignItems: "center", gap: 26, marginBottom: 34, fontFamily: FONT.body, fontSize: 38, color: C.white, ...rise(frame, 12 + i * 8, 20) }}>
          <span
            style={{
              width: 44, height: 44, borderRadius: 22, display: "inline-flex", alignItems: "center", justifyContent: "center",
              border: `2px solid ${done ? C.amber : "rgba(255,255,255,0.3)"}`, background: done ? C.amber : "transparent",
              color: C.navy, fontSize: 26, fontWeight: 800,
            }}
          >
            {done ? "✓" : ""}
          </span>
          {s}
        </div>
      );
    })}
  </>
);

const DeckVisual: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ position: "relative", height: "100%" }}>
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          position: "absolute", left: 40, top: 60, width: 560, height: 330, borderRadius: 22, padding: 36, boxSizing: "border-box",
          background: i === 2 ? C.cream : `rgba(255,255,255,${0.10 + i * 0.05})`, border: "1px solid rgba(255,255,255,0.2)",
          translate: interpolate(frame, [10 + i * 8, 44 + i * 8], ["0px 0px", `${i * 34}px ${i * 46}px`], { ...clamp, easing: EASE_OUT }),
          opacity: interpolate(frame, [6 + i * 8, 22 + i * 8], [0, 1], clamp),
        }}
      >
        {i === 2 && (
          <>
            <div style={{ height: 34, width: "60%", borderRadius: 8, background: C.violet, marginBottom: 26 }} />
            {[90, 75, 82].map((w) => <div key={w} style={{ height: 16, width: `${w}%`, borderRadius: 8, background: "rgba(17,23,49,0.18)", marginBottom: 18 }} />)}
            <div style={{ position: "absolute", right: 36, bottom: 36, width: 110, height: 110, borderRadius: 55, background: `conic-gradient(${C.amber} 0 62%, rgba(17,23,49,0.12) 0)` }} />
          </>
        )}
      </div>
    ))}
  </div>
);

const SkillCard: React.FC<{ copy: Copy; index: number }> = ({ copy, index }) => {
  const frame = useCurrentFrame();
  const s = copy.skills[index];
  return (
    <Stage glowX={78}>
      <div style={{ position: "absolute", left: 140, top: 0, bottom: 0, width: 860, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 28, letterSpacing: "0.16em", textTransform: "uppercase", color: C.amber, marginBottom: 30, ...rise(frame, 0, 20) }}>
          {s.n} · {copy.skillsEyebrow}
        </div>
        <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 104, lineHeight: 1, letterSpacing: "-0.03em", color: C.white, marginBottom: 28, ...rise(frame, 4) }}>{s.title}</div>
        <div style={{ fontFamily: FONT.body, fontSize: 44, color: "rgba(255,255,255,0.75)", marginBottom: 54, ...rise(frame, 10) }}>{s.sub}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          {s.tools.map((t, i) => (
            <span key={t} style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 30, color: C.white, padding: "14px 26px", borderRadius: 999, background: "rgba(139,111,214,0.22)", border: "1px solid rgba(207,196,250,0.35)", ...rise(frame, 18 + i * 5, 20) }}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <Panel frame={frame}>
        {index === 0 && <ChatVisual frame={frame} copy={copy} />}
        {index === 1 && <VisualVisual frame={frame} />}
        {index === 2 && <AgentVisual frame={frame} copy={copy} />}
        {index === 3 && <DeckVisual frame={frame} />}
      </Panel>
    </Stage>
  );
};

/** 10–22 s: the four skills, three seconds each. */
export const Skills: React.FC<{ copy: Copy }> = ({ copy }) => (
  <Series>
    {[0, 1, 2, 3].map((i) => (
      <Series.Sequence key={i} durationInFrames={SKILL_FRAMES} name={copy.skills[i].title}>
        <SkillCard copy={copy} index={i} />
      </Series.Sequence>
    ))}
  </Series>
);

export const SKILLS_DURATION = SKILL_FRAMES * 4;
