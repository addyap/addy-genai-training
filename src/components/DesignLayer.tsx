import { useEffect } from 'react';

/**
 * The site behaves like the design tool it was made with: hovering a card selects it,
 * with a dashed outline and its live measurement (`card · 560×312`). This writes the
 * size into `data-dim` on hover; the look lives in index.css (`.card-surface`,
 * `[data-gen]`). Fine pointers only, never on touch.
 */
const DesignLayer = () => {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let last: HTMLElement | null = null;
    const onOver = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('.card-surface, [data-gen]');
      if (!el || el === last) return;
      last = el;
      el.dataset.dim = `${Math.round(el.offsetWidth)}×${Math.round(el.offsetHeight)}`;
    };
    document.addEventListener('pointerover', onOver, { passive: true });
    return () => document.removeEventListener('pointerover', onOver);
  }, []);
  return null;
};

export default DesignLayer;
