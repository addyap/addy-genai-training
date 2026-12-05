import React from "react";
import { Img, staticFile } from "remotion";
import { Stage } from "./Backdrop";
import { Field } from "./Field";
import { C, COPY, FONT, type Locale } from "./brand";

/** Open Graph / Twitter card, 1200×630 (public/social-preview.png on the site). */
export const SocialPreview: React.FC<{ locale: Locale }> = ({ locale }) => {
  const copy = COPY[locale];
  return (
    <Stage glowX={78}>
      {/* the hero's five-point answer, in particles, exactly as the page ends up */}
      <Field lines={copy.answer} region={{ x: 690, y: 150, w: 450, h: 360 }} build={1} flow={60} ambient={260} />
      <div style={{ position: "absolute", left: 80, top: 70, display: "flex", alignItems: "center", gap: 26 }}>
        <Img src={staticFile("logo-white.svg")} style={{ height: 62 }} />
        <span style={{ width: 1, height: 44, background: "rgba(255,255,255,0.25)" }} />
        <span style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 22, color: C.white }}>
          <span style={{ color: C.lavender, marginRight: 10 }}>03</span>{locale === "fr" ? "IA générative" : "Generative AI"}
        </span>
      </div>
      <div style={{ position: "absolute", left: 80, bottom: 76 }}>
        <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 82, lineHeight: 0.98, letterSpacing: "-0.03em", color: C.white }}>
          <div>{copy.head1}</div>
          <div style={{ background: `linear-gradient(100deg, #C9BBFF, ${C.violetSoft} 40%, ${C.amber})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", paddingBottom: 8 }}>
            {copy.head2}
          </div>
        </div>
        <div style={{ fontFamily: FONT.body, fontSize: 24, color: "rgba(255,255,255,0.72)", marginTop: 22 }}>
          {locale === "fr" ? "Formateur certifié · Fréjus · Cannes" : "Certified trainer · Fréjus · Cannes"} · <b style={{ color: C.white }}>ia.antonyaddy.com</b>
        </div>
      </div>
    </Stage>
  );
};
