import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';
import { useLocale, localizePath, useT } from '@/i18n';
import { BUSINESS_REF, PERSON_REF, SITE_URL, siteUrl } from '@/lib/site';
import { getArticles } from '@/lib/blog';

const CONTENT = {
  fr: {
    seoTitle: 'Blog IA générative | Antony Addy',
    seoDesc: "Retours d'expérience, tutoriels et guides pratiques sur l'IA générative : outils, méthodes et projets concrets, par un formateur qui les utilise au quotidien.",
    keywords: ['blog IA générative', 'outils IA', 'Kahoot IA', 'Decap CMS', 'ChatGPT Claude Perplexity', 'Manus IA', 'formation IA'],
    badge: 'Blog',
    h1: "L'IA générative, en pratique",
    lede: "Retours d'expérience, tutoriels et guides : ce que j'apprends en concevant mes propres outils avec l'IA",
    heroPrompt: "Montre-moi ce que l'IA permet vraiment de faire",
    read: "Lire l'article",
    minutes: 'min de lecture',
    dateLocale: 'fr-FR',
  },
  en: {
    seoTitle: 'Generative AI blog | Antony Addy',
    seoDesc: 'Case studies, how-tos and practical guides on generative AI: tools, methods and real projects, from a trainer who uses them every day.',
    keywords: ['generative AI blog', 'AI tools', 'Kahoot AI', 'Decap CMS', 'ChatGPT Claude Perplexity', 'Manus AI', 'AI training'],
    badge: 'Blog',
    h1: 'Generative AI, in practice',
    lede: "Case studies, how-tos and guides: what I learn building my own tools with AI",
    heroPrompt: 'Show me what AI can really do',
    read: 'Read the article',
    minutes: 'min read',
    dateLocale: 'en-GB',
  },
};

const Blog = () => {
  const locale = useLocale();
  const t = useT(CONTENT);
  const articles = getArticles(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": t.seoTitle,
    "url": siteUrl(localizePath('/blog', locale)),
    "inLanguage": locale,
    "author": PERSON_REF,
    "publisher": BUSINESS_REF,
    "blogPost": articles.map((a) => ({
      "@type": "BlogPosting",
      "headline": a.title,
      "url": `${SITE_URL}${localizePath(a.path, locale)}`,
      "datePublished": a.date,
    })),
  };

  return (
    <div className="min-h-screen">
      <SEOHead title={t.seoTitle} description={t.seoDesc} keywords={t.keywords} jsonLd={jsonLd} />

      <PageHero badge={t.badge} title={t.h1} lede={t.lede} prompt={t.heroPrompt} hue={168} />

      <section className="py-14 sm:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6" data-reveal-group>
            {articles.map((a) => (
              <Link
                key={a.slug}
                to={localizePath(a.path, locale)}
                className="card-surface group relative flex flex-col overflow-hidden transition-shadow hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                data-reveal
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${a.accent}`} />
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 font-semibold text-primary">{a.tag}</span>
                    <time dateTime={a.date}>{new Date(a.date).toLocaleDateString(t.dateLocale, { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{a.readingMinutes} {t.minutes}</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">{a.title}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground flex-1">{a.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    {t.read}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
