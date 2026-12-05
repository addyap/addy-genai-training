import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { useLocale, localizePath, type Locale } from '@/i18n';
import { CONTACT_URL, whatsappUrl } from '@/lib/site';
import HeroCanvas, { HeroPrompt } from './HeroCanvas';
import { CANVAS } from './heroCanvas.data';

/**
 * Signature hero — « De l'intention à l'intelligence ».
 * The copy is there from the first paint. Behind and beside it, the living canvas
 * (HeroCanvas.tsx): four AI agents build a board of real work at once, a poster, an
 * email, a chart, a slide, a voice-over, a sheet, an automation, while the prompt box
 * under the headline types each instruction as it starts. One sentence in, real work out.
 */

const HERO = {
  fr: {
    kicker: '03 · IA générative · Antony Addy',
    head1: "De l'intention",
    head2a: 'à ',
    head2b: "l'intelligence",
    subA: 'Je forme vos équipes à transformer une phrase du quotidien en un résultat ',
    subFiable: 'fiable',
    subB: " avec l'IA générative — ",
    subJargon: 'sans jargon',
    subC: ', sur vos propres cas d’usage.',
    meta: "Formateur certifié d'État · Fréjus · Cannes · présentiel & distanciel · en français ou en anglais",
    quote: 'Demander un devis',
    seeTraining: 'Voir les formations',
    whatsapp: 'Une question ? WhatsApp',
    newTab: " (s'ouvre dans un nouvel onglet)",
  },
  en: {
    kicker: '03 · Generative AI · Antony Addy',
    head1: 'From intention',
    head2a: 'to ',
    head2b: 'intelligence',
    subA: 'I train your teams to turn an everyday sentence into a ',
    subFiable: 'reliable',
    subB: ' result with generative AI — ',
    subJargon: 'no jargon',
    subC: ', on your own real use cases.',
    meta: 'State-certified trainer · Fréjus · Cannes · on-site & remote · in French or English',
    quote: 'Get a quote',
    seeTraining: 'See the training',
    whatsapp: 'A question? WhatsApp',
    newTab: ' (opens in a new tab)',
  },
} satisfies Record<Locale, Record<string, string>>;

const HeroSection = () => {
  const locale = useLocale();
  const t = HERO[locale];
  const lp = (href: string) => localizePath(href, locale);
  const handleNavClick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const stageRef = useRef<HTMLElement>(null);
  const canvas = CANVAS[locale];
  const [prompt, setPrompt] = useState(canvas.tiles[canvas.tiles.length - 1].prompt);

  // Entrance: starts as soon as React is live, never waits for anything else.
  useEffect(() => { stageRef.current?.classList.add('is-live'); }, []);

  return (
    <section ref={stageRef} className="hero-stage">
      <div className="hero-aurora" aria-hidden="true"><i /><i /><i /><i /></div>
      <HeroCanvas copy={canvas} onPrompt={setPrompt} />
      <div className="hero-content relative z-[3] w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="hero-grid">
        <div className="hero-copy">
        <span className="hero-kicker hero-reveal">
          <span className="dot" />
          {t.kicker}
        </span>

        <h1 className="hero-head mt-6 text-white">
          <span className="line"><span>{t.head1}</span></span>
          <span className="line"><span>{t.head2a}<span className="hero-grad">{t.head2b}</span></span></span>
        </h1>

        <div className="hero-reveal hero-prompt-wrap mt-8">
          <HeroPrompt label={canvas.promptLabel} prompt={prompt} />
        </div>

        <p className="hero-sub hero-reveal mt-6 max-w-[46ch] text-lg sm:text-xl text-white/80 leading-relaxed">
          {t.subA}
          <b className="font-semibold text-white">{t.subFiable}</b>{t.subB}
          <b className="font-semibold text-white">{t.subJargon}</b>{t.subC}
        </p>

        <p
          className="hero-meta hero-reveal mt-4 max-w-[52ch] text-sm text-white/60"
        >
          {t.meta}
        </p>

        {/* One primary action; training is the secondary path; WhatsApp a quiet direct line */}
        <div className="hero-cta hero-reveal mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-4 items-stretch sm:items-center">
          <a href={CONTACT_URL} onClick={handleNavClick}>
            <Button size="lg" className="w-full sm:w-auto text-base">
              {t.quote}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </a>

          <Link to={lp('/formations')} onClick={handleNavClick}>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-white/40 bg-white/5 text-white hover:bg-white hover:text-primary backdrop-blur-sm text-base"
            >
              {t.seeTraining}
            </Button>
          </Link>

          <a
            href={whatsappUrl(locale)}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center justify-center gap-2 rounded-full py-2 text-sm font-medium text-white/75 transition-colors duration-fast hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <MessageCircle className="h-4 w-4 text-green-400" aria-hidden="true" />
            {t.whatsapp}
            <span className="sr-only">{t.newTab}</span>
          </a>
        </div>
        </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
