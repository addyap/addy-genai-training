import { useEffect, useRef } from 'react';
import { Mail, Sparkles, Table2 } from 'lucide-react';
import { useLocale, type Locale } from '@/i18n';

/**
 * A live miniature of each skill, at the top of its card: the instruction, then what
 * comes out. 0 conversation (an answer writes itself), 1 visual (an image resolves out
 * of noise, the way diffusion models work), 2 automation (a flow wires up and runs),
 * 3 office suite (a sheet's column fills itself in). Plays once when it scrolls into
 * view and again on hover. The finished state is the resting state, so prerender,
 * no-JS and reduced motion all show the result. Styles: `.skill-demo` in index.css.
 */

const COPY: Record<Locale, {
  chat: { prompt: string; lines: string[] };
  visual: { prompt: string };
  flow: { nodes: [string, string, string]; status: string };
  sheet: { formula: string; head: [string, string]; rows: [string, string][] };
}> = {
  fr: {
    chat: { prompt: 'Fais le compte rendu de la réunion de ce matin.', lines: ['3 décisions prises', '2 actions, chacune avec son responsable', 'Prochain point : jeudi, 10 h'] },
    visual: { prompt: 'Affiche · coucher de soleil sur la mer, style aplat' },
    flow: { nodes: ['Emails', 'IA', 'Tableau'], status: 'Emails triés et classés' },
    sheet: {
      formula: '=IA("classe ces demandes")',
      head: ['Demande', 'Catégorie'],
      rows: [['Devis formation', 'Commercial'], ['Facture de mars', 'Compta'], ['Accès Wi-Fi', 'Support'], ['Congés de juin', 'RH']],
    },
  },
  en: {
    chat: { prompt: 'Write up this morning’s meeting.', lines: ['3 decisions made', '2 actions, each with an owner', 'Next check-in: Thursday, 10am'] },
    visual: { prompt: 'Poster · sunset over the sea, flat style' },
    flow: { nodes: ['Emails', 'AI', 'Sheet'], status: 'Emails sorted and filed' },
    sheet: {
      formula: '=AI("sort these requests")',
      head: ['Request', 'Category'],
      rows: [['Training quote', 'Sales'], ['March invoice', 'Accounts'], ['Wi-Fi access', 'Support'], ['June leave', 'HR']],
    },
  },
};

const SkillDemo = ({ kind }: { kind: 0 | 1 | 2 | 3 }) => {
  const locale = useLocale();
  const c = COPY[locale];
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const play = () => {
      el.classList.remove('is-play');
      void el.offsetWidth; // restart the CSS timeline
      el.classList.add('is-play');
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { play(); io.disconnect(); }
    }, { rootMargin: '0px 0px -20% 0px' });
    io.observe(el);
    const card = el.closest<HTMLElement>('.card-surface');
    let last = 0;
    const replay = () => {
      // once it has played, a hover replays it (not more than every 4 s)
      if (!el.classList.contains('is-play') || performance.now() - last < 4000) return;
      last = performance.now();
      play();
    };
    card?.addEventListener('pointerenter', replay);
    return () => { io.disconnect(); card?.removeEventListener('pointerenter', replay); };
  }, []);

  return (
    <div ref={ref} className={`skill-demo is-k${kind}`} aria-hidden="true">
      {kind === 0 && (
        <>
          <div className="sd-prompt"><span className="sd-chev">›</span><span className="sd-type">{c.chat.prompt}</span></div>
          <div className="sd-answer">
            {c.chat.lines.map((l, i) => (
              <div key={l} className="sd-line" style={{ '--d': `${900 + i * 380}ms` } as React.CSSProperties}>
                <span className="sd-bullet" />{l}
              </div>
            ))}
          </div>
        </>
      )}

      {kind === 1 && (
        <>
          <div className="sd-prompt"><span className="sd-chev">›</span><span className="sd-type">{c.visual.prompt}</span></div>
          <div className="sd-canvas">
            <svg className="sd-scene" viewBox="0 0 320 120" preserveAspectRatio="xMidYMax slice">
              <defs>
                <linearGradient id="sd-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3b2a6b" />
                  <stop offset="0.55" stopColor="#c8648c" />
                  <stop offset="1" stopColor="#f4a76a" />
                </linearGradient>
              </defs>
              <rect width="320" height="120" fill="url(#sd-sky)" />
              <circle cx="200" cy="74" r="26" fill="#ffd9a0" />
              <path d="M0 78 Q60 62 120 76 T240 72 T320 70 V120 H0Z" fill="#5a3a7a" />
              <rect y="86" width="320" height="34" fill="#2b2357" />
              <rect x="150" y="92" width="100" height="3" rx="1.5" fill="#ffd9a0" opacity="0.8" />
              <rect x="166" y="100" width="68" height="3" rx="1.5" fill="#ffd9a0" opacity="0.55" />
              <rect x="180" y="108" width="40" height="3" rx="1.5" fill="#ffd9a0" opacity="0.35" />
            </svg>
            <svg className="sd-noise" viewBox="0 0 320 120" preserveAspectRatio="none">
              <filter id="sd-n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.55  0 0 0 1.4 -0.2" /></filter>
              <rect width="320" height="120" filter="url(#sd-n)" />
            </svg>
            <span className="sd-steps"><Sparkles className="h-3 w-3" /></span>
          </div>
        </>
      )}

      {kind === 2 && (
        <div className="sd-flow">
          <span className="sd-node"><Mail className="h-3.5 w-3.5" />{c.flow.nodes[0]}</span>
          <span className="sd-wire"><span className="sd-pulse" /></span>
          <span className="sd-node is-ai"><Sparkles className="h-3.5 w-3.5" />{c.flow.nodes[1]}</span>
          <span className="sd-wire is-2"><span className="sd-pulse" /></span>
          <span className="sd-node"><Table2 className="h-3.5 w-3.5" />{c.flow.nodes[2]}</span>
          <span className="sd-status"><span className="sd-tick">✓</span>{c.flow.status}</span>
        </div>
      )}

      {kind === 3 && (
        <div className="sd-sheet">
          <div className="sd-formula"><span className="fx">fx</span><span className="sd-type">{c.sheet.formula}</span></div>
          <div className="sd-grid">
            <span className="sd-h">{c.sheet.head[0]}</span><span className="sd-h">{c.sheet.head[1]}</span>
            {c.sheet.rows.map(([a, b], i) => (
              <span key={a} className="contents">
                <span className="sd-c">{a}</span>
                <span className="sd-c sd-fill" style={{ '--d': `${1000 + i * 260}ms` } as React.CSSProperties}>{b}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillDemo;
