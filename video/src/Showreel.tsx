import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { COPY, type Locale } from "./brand";
import { Opening } from "./scenes/Opening";
import { Intelligence, INTELLIGENCE_DURATION } from "./scenes/Intelligence";
import { Skills, SKILLS_DURATION } from "./scenes/Skills";
import { EndCard, Proof, Responsible } from "./scenes/Closing";

export type ShowreelProps = { locale: Locale };

const T = 15; // crossfade length, frames
const SCENES = [150, INTELLIGENCE_DURATION, SKILLS_DURATION, 150, 105, 150];
export const SHOWREEL_DURATION = SCENES.reduce((a, b) => a + b, 0) - T * (SCENES.length - 1);

const xfade = () => <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />;

/**
 * Site showreel — « De l'intention à l'intelligence ».
 * Silent by design (it autoplays muted on the site); every idea is on screen.
 */
export const Showreel: React.FC<ShowreelProps> = ({ locale }) => {
  const copy = COPY[locale];
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Opening" durationInFrames={150}><Opening copy={copy} /></TransitionSeries.Sequence>
      {xfade()}
      <TransitionSeries.Sequence name="Intelligence" durationInFrames={INTELLIGENCE_DURATION}><Intelligence copy={copy} /></TransitionSeries.Sequence>
      {xfade()}
      <TransitionSeries.Sequence name="Skills" durationInFrames={SKILLS_DURATION}><Skills copy={copy} /></TransitionSeries.Sequence>
      {xfade()}
      <TransitionSeries.Sequence name="Proof" durationInFrames={150}><Proof copy={copy} /></TransitionSeries.Sequence>
      {xfade()}
      <TransitionSeries.Sequence name="Responsible" durationInFrames={105}><Responsible copy={copy} /></TransitionSeries.Sequence>
      {xfade()}
      <TransitionSeries.Sequence name="End" durationInFrames={150}><EndCard copy={copy} /></TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
