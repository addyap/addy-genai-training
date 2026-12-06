// Served at the root of its own domain, ia.antonyaddy.com. BASE_PATH must
// match `base` in vite.config.ts ('' here, '/' there). Old www.antonyaddy.com/ia
// URLs are redirected in vercel.json.
export const BASE_PATH = '';
export const SITE_URL = 'https://ia.antonyaddy.com';

/** Absolute URL of a route on this site: '/' → https://ia.antonyaddy.com/, '/faq' → …/faq. */
export const siteUrl = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

/** A file in public/, which is served under the base path. */
export const asset = (file: string) => `${BASE_PATH}${file}`;

/** The English-training site (www.antonyaddy.com): a separate business, linked once from the footer. */
export const ENGLISH_SITE = 'https://www.antonyaddy.com/';

/** www.antonyaddy.com, where the shared protected contact form and WhatsApp hand-off live. */
const MAIN_SITE = 'https://www.antonyaddy.com';

// Enquiries go to the main site's protected contact form, preset to the
// "IA générative" subject. Plain <a>, not <Link>: it lives on www.antonyaddy.com.
export const CONTACT_URL = `${MAIN_SITE}/contact?sujet=ia`;

// The person behind both sites, Antony Addy. www.antonyaddy.com defines him in
// full; this site references him by the same @id so search engines see one
// person (name/url kept for parsers that don't follow @id).
export const PERSON_REF = {
  "@type": "Person",
  "@id": "https://www.antonyaddy.com/#antony-addy",
  "name": "Antony Addy",
  "url": "https://www.antonyaddy.com",
  "sameAs": ["https://www.linkedin.com/in/antonyaddy"],
};
// This site's own business entity: generative-AI training, run by Antony Addy.
// Defined in full on the home page (Home.tsx buildJsonLd); other pages
// reference it by @id.
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const BUSINESS_REF = {
  "@type": "EducationalOrganization",
  "@id": BUSINESS_ID,
  "name": "Antony Addy — Formation IA générative",
  "url": `${SITE_URL}/`,
};

// WhatsApp goes through the main site's protected hand-off (api/whatsapp.ts in
// addys-english-pro, served at www.antonyaddy.com/whatsapp): it opens WhatsApp
// for a person who clicks and never shows the number to scrapers. Plain <a>.
export const whatsappUrl = (locale: string) => `${MAIN_SITE}/whatsapp?c=${locale === 'en' ? 'ia-en' : 'ia'}`;
