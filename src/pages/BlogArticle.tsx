import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';
import SiteLink from '../components/SiteLink';
import { Button } from '../components/ui/button';
import { useLocale, localizePath, canonicalPath, useT } from '@/i18n';
import { BUSINESS_REF, CONTACT_URL, PERSON_REF, siteUrl } from '@/lib/site';
import { getArticle } from '@/lib/blog';
import NotFound from './NotFound';

const CONTENT = {
  fr: {
    back: 'Tous les articles',
    minutes: 'min de lecture',
    by: 'Par Antony Addy',
    dateLocale: 'fr-FR',
    further: 'Pour aller plus loin',
    ctaTitle: 'Envie de mettre l’IA au travail dans votre équipe ?',
    ctaSub: 'Des formations concrètes, adaptées à vos outils et à vos métiers.',
    ctaButton: 'Demander un devis',
  },
  en: {
    back: 'All articles',
    minutes: 'min read',
    by: 'By Antony Addy',
    dateLocale: 'en-GB',
    further: 'Further reading',
    ctaTitle: 'Want to put AI to work in your team?',
    ctaSub: 'Hands-on training, built around your tools and your jobs.',
    ctaButton: 'Get a quote',
  },
};

const BlogArticle = () => {
  const locale = useLocale();
  const t = useT(CONTENT);
  const slug = canonicalPath(useLocation().pathname).replace(/^\/blog\//, '').replace(/\/$/, '');
  const article = getArticle(slug, locale);
  if (!article) return <NotFound />;

  const url = siteUrl(localizePath(article.path, locale));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "description": article.description,
    "url": url,
    "mainEntityOfPage": url,
    "datePublished": article.date,
    "dateModified": article.date,
    "inLanguage": locale,
    "author": PERSON_REF,
    "publisher": BUSINESS_REF,
  };

  return (
    <div className="min-h-screen">
      <SEOHead title={`${article.title} | Antony Addy`} description={article.description} jsonLd={jsonLd} />

      <PageHero badge={article.tag} title={article.title} lede={article.description} hue={168}>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-white/70">
          <span>{t.by}</span>
          <time dateTime={article.date}>{new Date(article.date).toLocaleDateString(t.dateLocale, { day: 'numeric', month: 'long', year: 'numeric' })}</time>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{article.readingMinutes} {t.minutes}</span>
        </div>
      </PageHero>

      <article className="py-12 sm:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to={localizePath('/blog', locale)} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline mb-8 min-h-[44px]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.back}
          </Link>

          <div className="space-y-5 text-base sm:text-lg leading-relaxed text-foreground/85">
            {article.blocks.map((b, i) => {
              if (b.type === 'h2') return <h2 key={i} className="font-display text-2xl font-semibold text-foreground pt-6">{b.text}</h2>;
              if (b.type === 'ul') return (
                <ul key={i} className="list-disc space-y-2 pl-6 marker:text-primary">
                  {b.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              );
              return <p key={i}>{b.text}</p>;
            })}
          </div>

          {article.related.length > 0 && (
            <aside className="mt-12 card-surface p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-3">{t.further}</h2>
              <ul className="space-y-2">
                {article.related.map((r) => (
                  <li key={r.to}>
                    <SiteLink to={r.to} className="inline-flex items-center gap-1.5 text-primary font-medium hover:underline min-h-[44px]">
                      {r.label}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </article>

      <section className="relative py-14 sm:py-20 bg-ia-gradient text-white overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid-dark" />
        <div className="relative max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">{t.ctaTitle}</h2>
          <p className="text-lg mb-8 text-white/85">{t.ctaSub}</p>
          <a href={CONTACT_URL}>
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-none">{t.ctaButton}</Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default BlogArticle;
