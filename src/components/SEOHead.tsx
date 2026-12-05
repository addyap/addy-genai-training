import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { getLocaleFromPath, canonicalPath, localizePath } from '../i18n';
import { SITE_URL, siteUrl, PERSON_REF, BUSINESS_REF } from '@/lib/site';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  jsonLd?: object;
  robots?: string;
}

const SEOHead = ({
  title = "Antony Addy — Formateur en IA Générative",
  description = "Formations en intelligence artificielle générative pour entreprises et indépendants, par un formateur professionnel d'adultes certifié d'État.",
  keywords = ["formation IA générative", "formateur intelligence artificielle", "ChatGPT entreprise", "formation ChatGPT", "prompt engineering", "IA France"],
  canonicalUrl,
  ogImage,
  jsonLd,
  robots = "index, follow"
}: SEOHeadProps) => {
  const location = useLocation();
  const locale = getLocaleFromPath(location.pathname);
  const currentUrl = canonicalUrl || siteUrl(location.pathname);
  // Social card rendered in Remotion (video/src/SocialPreview.tsx), one per language.
  const image = ogImage ?? (locale === 'en' ? '/social-preview-en.png' : '/social-preview.png');
  const ogImageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  // hreflang alternates: map the current route to both language URLs.
  const routeCanonical = canonicalPath(location.pathname); // '/', '/formations', …
  const frUrl = siteUrl(routeCanonical);
  const enUrl = siteUrl(localizePath(routeCanonical, 'en'));

  const defaultJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": locale === 'en' ? "Antony Addy — Generative AI Training" : "Antony Addy — Formation IA Générative",
    "url": SITE_URL,
    "inLanguage": locale,
    "author": PERSON_REF,
    "publisher": BUSINESS_REF
  };

  const structuredData = jsonLd || defaultJsonLd;

  return (
    <Helmet htmlAttributes={{ lang: locale }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(", ")} />
      <meta name="robots" content={robots} />
      <meta name="author" content="Antony Addy" />
      <meta name="language" content={locale === 'en' ? 'English' : 'French'} />
      <link rel="canonical" href={currentUrl} />

      {/* hreflang alternates */}
      <link rel="alternate" hrefLang="fr" href={frUrl} />
      <link rel="alternate" hrefLang="en" href={enUrl} />
      <link rel="alternate" hrefLang="x-default" href={frUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Antony Addy — Formateur en IA Générative" />
      <meta property="og:locale" content={locale === 'en' ? 'en_GB' : 'fr_FR'} />
      {locale === 'en'
        ? <meta property="og:locale:alternate" content="fr_FR" />
        : <meta property="og:locale:alternate" content="en_GB" />}
      <meta property="og:site_name" content="Antony Addy — Formation IA Générative" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />
      <meta name="twitter:image:alt" content="Antony Addy — Formateur en IA Générative" />

      {/* Additional SEO */}
      <meta name="geo.region" content="FR-83" />
      <meta name="geo.placename" content="Fréjus" />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default SEOHead;
