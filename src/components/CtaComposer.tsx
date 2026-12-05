import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Closing call to action as the studio's composer: requests a client might bring type
 * themselves into the box, and the box's send button is the quote request. The first
 * request is in the markup, so prerender, no-JS and reduced motion read a full sentence.
 */
interface CtaComposerProps {
  ideas: string[];
  label: string;
  href: string;
  onClick?: () => void;
}

const CtaComposer = ({ ideas, label, href, onClick }: CtaComposerProps) => {
  const textRef = useRef<HTMLSpanElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = textRef.current, box = boxRef.current;
    if (!el || !box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0, idea = 0, i = ideas[0].length, deleting = true, onScreen = false, wait = 2600;
    const tick = () => {
      if (!onScreen || document.hidden) { timer = window.setTimeout(tick, 400); return; }
      const s = ideas[idea];
      if (deleting) {
        i = Math.max(0, i - 2);
        el.textContent = s.slice(0, i);
        if (i === 0) { deleting = false; idea = (idea + 1) % ideas.length; }
        timer = window.setTimeout(tick, i === 0 ? 260 : 14);
      } else {
        const next = ideas[idea];
        i += 1;
        el.textContent = next.slice(0, i);
        if (i >= next.length) { deleting = true; timer = window.setTimeout(tick, wait); return; }
        timer = window.setTimeout(tick, 26 + Math.random() * 24);
      }
    };
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; });
    io.observe(box);
    timer = window.setTimeout(tick, wait);
    wait = 2800;
    return () => { clearTimeout(timer); io.disconnect(); };
  }, [ideas]);

  return (
    <div ref={boxRef} className="cta-composer">
      <span className="chev" aria-hidden="true">›</span>
      <span className="txt" aria-hidden="true"><span ref={textRef}>{ideas[0]}</span><span className="caret" /></span>
      <a href={href} onClick={onClick} className="send">
        {label}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
};

export default CtaComposer;
