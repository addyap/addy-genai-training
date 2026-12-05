// Served at the root of its own domain, ia.antonyaddy.com. BASE_PATH must
// match `base` in vite.config.ts ('' here, '/' there). Old www.antonyaddy.com/ia
// URLs are redirected in vercel.json.
export const BASE_PATH = '';
export const SITE_URL = 'https://ia.antonyaddy.com';

/** Absolute URL of a route on this site: '/' → https://ia.antonyaddy.com/, '/faq' → …/faq. */
export const siteUrl = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

/** A file in public/, which is served under the base path. */
export const asset = (file: string) => `${BASE_PATH}${file}`;

/** The main site, where the protected contact form and WhatsApp hand-off live. */
const MAIN_SITE = 'https://www.antonyaddy.com';

// Enquiries go to the main site's protected contact form, preset to the
// "IA générative" subject. Plain <a>, not <Link>: it lives on www.antonyaddy.com.
export const CONTACT_URL = `${MAIN_SITE}/contact?sujet=ia`;

// The one Antony Addy identity, defined in full by the main site's JSON-LD.
// Reference it by @id (name/url kept for parsers that don't follow @id).
export const PERSON_REF = {
  "@type": "Person",
  "@id": "https://www.antonyaddy.com/#antony-addy",
  "name": "Antony Addy",
  "url": "https://www.antonyaddy.com",
  "sameAs": ["https://www.linkedin.com/in/antonyaddy"],
};
export const BUSINESS_REF = {
  "@type": "ProfessionalService",
  "@id": "https://www.antonyaddy.com/#business",
  "name": "Antony Addy",
  "url": "https://www.antonyaddy.com",
};

// WhatsApp goes through the main site's protected hand-off (api/whatsapp.ts in
// addys-english-pro, served at www.antonyaddy.com/whatsapp): it opens WhatsApp
// for a person who clicks and never shows the number to scrapers. Plain <a>.
export const whatsappUrl = (locale: string) => `${MAIN_SITE}/whatsapp?c=${locale === 'en' ? 'ia-en' : 'ia'}`;
