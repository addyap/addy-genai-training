import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import { useLocale, type Locale } from '@/i18n';
import { asset } from '@/lib/site';

// The site showreel: made in Remotion (video/), with the hero sculpture modelled in
// Blender (design/blender/). Silent, so it can play muted; every idea is on screen.
// Sources load only near the viewport; it plays only while visible, never with
// reduced motion, and always has a visible pause control (WCAG 2.2.2).

const COPY = {
  fr: {
    eyebrow: 'En 30 secondes',
    title: "De l'intention à l'intelligence, en images",
    desc: "Les quatre compétences, les outils et ce que je construis avec l'IA — le tout conçu par mes soins.",
    play: 'Lire la vidéo',
    pause: 'Mettre la vidéo en pause',
    label: "Film de présentation des formations en IA générative d'Antony Addy",
    credit: 'Film animé avec Remotion · sculpture 3D modélisée dans Blender · interface en three.js',
  },
  en: {
    eyebrow: 'In 30 seconds',
    title: 'From intention to intelligence, in motion',
    desc: "The four skills, the tools and what I build with AI — all designed in-house.",
    play: 'Play the video',
    pause: 'Pause the video',
    label: "Showreel of Antony Addy's generative-AI training",
    credit: 'Animated in Remotion · 3D sculpture modelled in Blender · live in three.js',
  },
} satisfies Record<Locale, Record<string, string>>;

const ShowreelSection = () => {
  const locale = useLocale();
  const t = COPY[locale];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const near = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setLoaded(true); near.disconnect(); }
    }, { rootMargin: '400px 0px' });
    const seen = new IntersectionObserver(([e]) => {
      if (reduce || userPaused.current) return;
      if (e.isIntersecting) video.play().catch(() => { /* autoplay refused: the play button stays */ });
      else video.pause();
    }, { threshold: 0.5 });
    near.observe(video);
    seen.observe(video);
    return () => { near.disconnect(); seen.disconnect(); };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    setLoaded(true);
    if (video.paused) { userPaused.current = false; video.play().catch(() => {}); }
    else { userPaused.current = true; video.pause(); }
  };

  const src = (ext: string) => asset(`/video/showreel-${locale}.${ext}`);

  return (
    <section className="relative py-16 sm:py-28 bg-ia-navy text-white overflow-hidden">
      <div className="absolute inset-0 bg-dot-grid-dark" />
      <div className="motion-drift absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-primary/25 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.desc} light />

        <div className="showreel-frame" data-reveal>
          <video
            ref={videoRef}
            className="block w-full h-auto"
            poster={asset(`/video/showreel-${locale}-poster.webp`)}
            width={1280}
            height={720}
            muted
            loop
            playsInline
            preload="none"
            aria-label={t.label}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            key={locale}
          >
            {loaded && <source src={src('webm')} type="video/webm" />}
            {loaded && <source src={src('mp4')} type="video/mp4" />}
          </video>
          <button
            type="button"
            onClick={toggle}
            className={`showreel-toggle ${playing ? 'is-playing' : ''}`}
            aria-label={playing ? t.pause : t.play}
          >
            {playing ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-6 w-6 translate-x-[1px]" aria-hidden="true" />}
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-white/55">{t.credit}</p>
      </div>
    </section>
  );
};

export default ShowreelSection;
