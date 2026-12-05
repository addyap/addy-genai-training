import type { ReactNode } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Inner-page hero, in the home studio's language: the navy drafting table (dot grid),
 * a glow in the page's own hue, and the page's question written as the instruction it
 * answers, in a composer. Everything is visible from first paint; only the caret moves.
 */
interface PageHeroProps {
  badge: string;
  title: ReactNode;
  lede?: ReactNode;
  /** The everyday instruction this page answers. */
  prompt?: string;
  /** Hue of the page's glow (the studio's use-case hues: 256, 26, 168, 330). */
  hue?: number;
  children?: ReactNode;
}

const PageHero = ({ badge, title, lede, prompt, hue = 256, children }: PageHeroProps) => (
  <section className="page-hero" style={{ '--hue': hue } as React.CSSProperties}>
    <div className="relative z-[1] max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
      <div className="page-hero-badge animate-fade-in-up">
        <span className="dot" />
        {badge}
      </div>
      <h1 className="page-hero-title animate-fade-in-up animate-delay-100">{title}</h1>
      {lede && <p className="page-hero-lede animate-fade-in-up animate-delay-200">{lede}</p>}
      {prompt && (
        <div className="page-hero-prompt animate-fade-in-up animate-delay-300" aria-hidden="true">
          <span className="chev">›</span>
          <span className="txt">{prompt}<span className="caret" /></span>
          <span className="send"><ArrowUp className="h-4 w-4" strokeWidth={2.5} /></span>
        </div>
      )}
      {children && <div className="mt-8 animate-fade-in-up animate-delay-300">{children}</div>}
    </div>
  </section>
);

export default PageHero;
