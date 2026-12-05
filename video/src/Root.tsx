import React from "react";
import { Composition, Still } from "remotion";
import { SocialPreview } from "./SocialPreview";
import { Showreel, SHOWREEL_DURATION } from "./Showreel";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Showreel-fr" component={Showreel} durationInFrames={SHOWREEL_DURATION} fps={30} width={1920} height={1080} defaultProps={{ locale: "fr" as const }} />
    <Composition id="Showreel-en" component={Showreel} durationInFrames={SHOWREEL_DURATION} fps={30} width={1920} height={1080} defaultProps={{ locale: "en" as const }} />
    <Still id="Social-fr" component={SocialPreview} width={1200} height={630} defaultProps={{ locale: "fr" as const }} />
    <Still id="Social-en" component={SocialPreview} width={1200} height={630} defaultProps={{ locale: "en" as const }} />
  </>
);
