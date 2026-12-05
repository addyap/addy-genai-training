import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Constellation, Sculpture, Stage } from "../Backdrop";
import { C, clamp, EASE_OUT, FONT, type Copy } from "../brand";

/** 5–10 s: the instruction is sent — noise settles into the sculpture, the headline lands. */
export const Intelligence: React.FC<{ copy: Copy }> = ({ copy }) => {
  const frame = useCurrentFrame();
  const conv = interpolate(frame, [0, 60], [0.55, 1], { ...clamp, easing: EASE_OUT });
  const line = (delay: number) => ({
    opacity: interpolate(frame, [delay, delay + 20], [0, 1], clamp),
    translate: interpolate(frame, [delay, delay + 36], ["0px 70px", "0px 0px"], { ...clamp, easing: EASE_OUT }),
  });

  return (
    <Stage glowX={70}>
      <Constellation conv={conv} cx={1340} cy={540} radius={400} frame={frame + 150} />
      <Sculpture
        size={860}
        style={{
          left: 1340 - 430, top: 540 - 430,
          opacity: interpolate(frame, [18, 54], [0, 1], { ...clamp, easing: EASE_OUT }),
          scale: interpolate(frame, [18, 90], [0.94, 1], { ...clamp, easing: EASE_OUT }),
          rotate: interpolate(frame, [0, 150], ["-4deg", "3deg"]),
        }}
      />
      <div style={{ position: "absolute", left: 140, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 150, lineHeight: 0.98, letterSpacing: "-0.03em", color: C.white }}>
          <div style={{ overflow: "hidden", paddingBottom: 18 }}><div style={line(6)}>{copy.head1}</div></div>
          <div style={{ overflow: "hidden", paddingBottom: 18 }}>
            <div
              style={{
                ...line(14),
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
