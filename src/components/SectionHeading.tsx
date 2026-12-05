import { ReactNode, useEffect, useRef } from 'react';
import type { LucideIcon } from 'lucide-react';

interface SectionHeadingProps {
  eyebrow?: string;
  /** Optional symbol in the eyebrow pill, in place of the dot. */
  icon?: LucideIcon;
  title: ReactNode;
  description?: ReactNode;
  align?: 'center' | 'left';
  light?: boolean;
  className?: string;
}

/**
 * Section heading. As it reveals, the title is briefly "laid out" like the hero
 * studio does it: a dashed frame with its live measurement, then the frame lifts
 * (`.gen-frame` in index.css; motion only, never on reduced motion).
 */
const SectionHeading = ({ eyebrow, icon: Icon, title, description, align = 'center', light = false, className = '' }: SectionHeadingProps) => {
  const isCenter = align === 'center';
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      el.dataset.dim = `h2 · ${Math.round(el.offsetWidth)}×${Math.round(el.offsetHeight)}`;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={`${isCenter ? 'text-center mx-auto' : 'text-left'} max-w-3xl mb-8 sm:mb-12 ${className}`} data-reveal-group>
      {eyebrow && (
        <div data-reveal="fade" className={`inline-flex items-center gap-2 mb-4 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider ${
          light ? 'bg-white/10 text-white/80 border border-white/15' : 'bg-primary/10 text-primary'
        }`}>
          {Icon
            ? <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            : <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-white' : 'bg-primary'}`} />}
          {eyebrow}
        </div>
      )}
      <div ref={frameRef} className={`gen-frame${isCenter ? ' mx-auto' : ''} mb-4`}>
        <h2 data-reveal="heading" className={`text-3xl sm:text-4xl font-bold ${light ? 'text-white' : 'text-foreground'}`}>
          {title}
        </h2>
      </div>
      {description && (
        <p data-reveal className={`text-lg sm:text-xl leading-relaxed ${light ? 'text-white/70' : 'text-muted-foreground'}`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
