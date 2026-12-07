import { Link } from 'react-router-dom';
import { MessageSquare, ImageIcon, Workflow, FileSpreadsheet, Gamepad2, Globe, CheckCircle2, Mail, MessageCircle, MapPin, Linkedin } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SectionHeading from '../components/SectionHeading';
import { Button } from '../components/ui/button';
import { useLocale, localizePath, useT, type Locale } from '@/i18n';
import { CONTACT_URL, asset, PERSON_REF, SITE_URL, whatsappUrl } from '@/lib/site';

const EXPERTISE_ICONS = [MessageSquare, ImageIcon, Workflow, FileSpreadsheet, Gamepad2, Globe];
const EXPERTISE_TONES = ['bg-primary/10 text-primary', 'bg-warm/20 text-warm-deep', 'bg-foreground/[0.07] text-foreground', 'bg-primary/10 text-primary', 'bg-warm/20 text-warm-deep', 'bg-foreground/[0.07] text-foreground'];

const CONTENT = {
  fr: {
    seoTitle: "À propos d'Antony Addy - Formateur en IA Générative",
    seoDesc: "Formateur Professionnel d'Adultes certifié (FPA) depuis 2017, plus de 20 ans d'accompagnement des entreprises, formateur en IA générative depuis 2023. Fréjus et Cannes.",
    keywords: ["Antony Addy", "formateur IA générative", "formateur professionnel d'adultes", "FPA", "Fréjus", "Cannes", "formateur IA bilingue"],
    badge: 'À propos',
    h1: "Formateur professionnel, utilisateur quotidien de l'IA générative",
    lede: "De l'anglais professionnel à l'intelligence artificielle générative",
    p1: "Formateur Professionnel d'Adultes certifié (FPA) depuis 2017, j'accompagne depuis plus de 20 ans entreprises et indépendants dans la réalisation de leurs projets. J'ai construit mon activité sur une conviction simple : une compétence ne s'acquiert vraiment qu'en la pratiquant sur des cas réels. C'est cette approche que j'applique à la formation en anglais professionnel, auprès de centres de formation, d'écoles de commerce, d'universités, de France Travail et d'entreprises en région PACA.",
    p2: "Depuis 2023, j'ai élargi mon expertise à l'intelligence artificielle générative : je forme équipes (RH, marketing, support) et professionnels indépendants à des usages concrets et responsables de l'IA, sans jargon. J'utilise ces outils au quotidien : préparation de supports, rédaction, automatisation de tâches, création de contenus pédagogiques — et conception de mes propres outils, comme Fluentory, ma suite d'outils numériques pour apprendre l'anglais, ou un agent d'audit de sites web développé avec Claude Code. Toutes mes créations, pédagogiques ou non, sont à ce jour entièrement autofinancées.",
    p3a: "Britannique natif et bilingue, j'anime ces formations ",
    p3strong: "en français comme en anglais",
    p3b: " : un même programme peut être livré dans l'une ou l'autre langue — utile pour les équipes internationales et les entreprises anglophones.",
    p4: "Chaque formation intègre les enjeux éthiques et réglementaires — RGPD, AI Act européen, fiabilité des contenus générés — pour gagner en efficacité sans perdre la maîtrise.",
    expertiseEyebrow: 'Expertise',
    expertiseTitle: 'Domaines pratiqués',
    expertiseDesc: "Des usages testés et utilisés dans mon activité, avant d'être enseignés",
    expertise: [
      { title: "IA conversationnelle", description: "Usage quotidien de ChatGPT, Claude, Gemini, Grok et Perplexity pour la rédaction, la recherche, l'organisation du travail et l'aide à la décision" },
      { title: "Création visuelle", description: "Génération d'images, de vidéos et de voix off (Google Flow, ElevenLabs, ChatGPT, Grok Imagine, Canva) pour la communication et le marketing" },
      { title: "Automatisation", description: "Conception d'agents IA, notamment avec Claude Code et Manus, pour automatiser des tâches complexes — exemple : un agent d'audit de sites web" },
      { title: "Bureautique augmentée", description: "Gemini intégré à Google Workspace, et création de présentations et documents avec Gamma.app" },
      { title: "Pédagogie interactive", description: "Quiz et jeux pédagogiques conçus avec l'aide de l'IA de Kahoot, pour des séances de formation vivantes et participatives" },
      { title: "Sites web conçus avec l'IA", description: "Création de sites avec Claude, jusqu'à l'intégration d'un CMS (Decap CMS via DecapBridge) pour en modifier le contenu sans coder" },
    ],
    qualEyebrow: 'Qualifications',
    qualTitle: 'Qualifications professionnelles',
    qualHeading: 'Formation & Expérience',
    qualifications: [
      "Formateur Professionnel d'Adultes (FPA), certifié d'État depuis 2017 — IFETH, Les Issambres",
      "BA (Hons) Modern Languages & European Studies — University of the West of England, Bristol",
      "Formation en IA générative depuis 2023, veille et autoformation continues",
      "Formateur d'anglais professionnel, en présentiel et en classes virtuelles depuis 2020",
      "Organisme de formation déclaré — NDA 93830738883 (DREETS Provence-Alpes-Côte d'Azur)",
      "SIRET : 483 178 893 00028",
    ],
    approachHeading: 'Approche Pédagogique',
    approach1: "Chaque formation part de vos cas d'usage réels : on travaille sur vos documents, vos outils et vos processus.",
    approach2: "Formations personnalisées, adaptées à votre secteur d'activité et au niveau de départ des participants.",
    ctaTitle: "Envie d'échanger sur votre projet ?",
    ctaSub: "Contactez-moi pour discuter de vos besoins et construire un programme sur mesure",
    ctaContact: 'Contactez-moi',
    ctaTraining: 'Voir mes formations',
  },
  en: {
    seoTitle: "About Antony Addy — Generative AI Trainer",
    seoDesc: "Certified adult-education trainer (FPA) since 2017, over 20 years supporting businesses, generative-AI trainer since 2023. Based in Fréjus and Cannes.",
    keywords: ["Antony Addy", "generative AI trainer", "corporate AI trainer", "AI trainer Fréjus", "AI trainer Cannes", "bilingual AI trainer"],
    badge: 'About',
    h1: "A professional trainer and daily user of generative AI",
    lede: "From business English to generative artificial intelligence",
    p1: "A certified adult-education trainer (FPA) since 2017, I've supported companies and independent professionals with their projects for over 20 years. I built my practice on one simple conviction: a skill is only truly acquired by practising it on real cases. That's the approach I bring to business-English training, for training centres, business schools, universities, France Travail and companies across the PACA region.",
    p2: "Since 2023 I've extended my expertise to generative AI: I train teams (HR, marketing, support) and independent professionals in concrete, responsible uses of AI, with no jargon. I use these tools every day: preparing materials, writing, automating tasks, creating teaching content — and building my own tools, such as Fluentory, my suite of digital tools for learning English, or a website-audit agent built with Claude Code. All my creations, educational or otherwise, have been entirely self-funded to date.",
    p3a: "A native British speaker, fully bilingual, I run this training ",
    p3strong: "in French or in English",
    p3b: ": the same programme can be delivered in either language — useful for international teams and English-speaking companies.",
    p4: "Every course covers the ethical and regulatory issues — GDPR, the EU AI Act, the reliability of generated content — so you gain efficiency without losing control.",
    expertiseEyebrow: 'Expertise',
    expertiseTitle: 'Fields I practise',
    expertiseDesc: "Uses I test and rely on in my own work before teaching them",
    expertise: [
      { title: "Conversational AI", description: "Daily use of ChatGPT, Claude, Gemini, Grok and Perplexity for writing, research, organising work and supporting decisions" },
      { title: "Visual creation", description: "Generating images, videos and voice-overs (Google Flow, ElevenLabs, ChatGPT, Grok Imagine, Canva) for communication and marketing" },
      { title: "Automation", description: "Designing AI agents, notably with Claude Code and Manus, to automate complex tasks — for example, a website-audit agent" },
      { title: "Augmented office suite", description: "Gemini inside Google Workspace, and AI-built presentations and documents with Gamma.app" },
      { title: "Interactive teaching", description: "Quizzes and learning games built with the help of Kahoot's AI, for lively, hands-on training sessions" },
      { title: "AI-built websites", description: "Building websites with Claude, right through to CMS integration (Decap CMS via DecapBridge) so content can be edited without code" },
    ],
    qualEyebrow: 'Qualifications',
    qualTitle: 'Professional qualifications',
    qualHeading: 'Training & Experience',
    qualifications: [
      "Certified Adult-Education Trainer (FPA), state-certified since 2017 — IFETH, Les Issambres",
      "BA (Hons) Modern Languages & European Studies — University of the West of England, Bristol",
      "Generative-AI training since 2023, with continuous monitoring and self-training",
      "Business-English trainer, on-site and in virtual classrooms since 2020",
      "Registered training provider — NDA 93830738883 (DREETS Provence-Alpes-Côte d'Azur)",
      "SIRET: 483 178 893 00028",
    ],
    approachHeading: 'Teaching approach',
    approach1: "Every course starts from your real use cases: we work on your documents, your tools and your processes.",
    approach2: "Tailored training, adapted to your sector and to the participants' starting level.",
    ctaTitle: "Want to talk through your project?",
    ctaSub: "Get in touch to discuss your needs and build a tailor-made programme",
    ctaContact: 'Contact me',
    ctaTraining: 'See my training',
  },
} satisfies Record<Locale, unknown>;

const buildJsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": locale === 'en' ? "About Antony Addy — Generative AI Trainer" : "À propos d'Antony Addy - Formateur en IA Générative",
  "description": locale === 'en'
    ? "Certified adult-education trainer (FPA) and native British speaker, training teams and independent professionals in generative AI since 2023, delivered in French or English"
    : "Formateur Professionnel d'Adultes certifié (FPA), britannique natif et bilingue, qui forme équipes et indépendants à l'IA générative depuis 2023, en français ou en anglais",
  "provider": {
    ...PERSON_REF,
    "jobTitle": locale === 'en' ? "Adult-Education Trainer — Generative AI & English" : "Formateur Professionnel d'Adultes — IA générative et Anglais",
    "image": `${SITE_URL}/antonyaddy1.jpg`,
    "email": "formations@antonyaddy.com",
    "knowsLanguage": ["en", "fr", "de"],
    "knowsAbout": ["Generative AI", "Prompt engineering", "ChatGPT", "Claude", "Claude Code", "Gemini", "Grok", "Perplexity", "Manus", "Kahoot", "Google Flow", "ElevenLabs", "Gamma", "Decap CMS", "AI agents", "AI automation", "GDPR", "EU AI Act", "Professional training"],
    "alumniOf": { "@type": "CollegeOrUniversity", "name": "University of the West of England, Bristol" },
  },
  "serviceType": "Formation IA Générative",
  "areaServed": ["France", "Var", "Alpes-Maritimes"],
  "inLanguage": ["fr", "en"],
  "availableLanguage": ["French", "English"]
});

const APropos = () => {
  const locale = useLocale();
  const t = useT(CONTENT) as typeof CONTENT['fr'];
  const lp = (href: string) => localizePath(href, locale);
  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <SEOHead
        title={t.seoTitle}
        description={t.seoDesc}
        keywords={t.keywords}
        jsonLd={buildJsonLd(locale)}
      />

      {/* Hero */}
      <section className="relative py-14 sm:py-24 bg-ia-navy text-white overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid-dark" />
        <div className="motion-drift absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.7fr_1fr] gap-10 lg:gap-16 items-start animate-fade-in-up">
            <div>
            <div className="inline-flex items-center gap-2 mb-5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {t.badge}
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              {t.h1}
            </h1>
            <p className="text-xl text-gradient-light font-medium mb-8">
              {t.lede}
            </p>
            <div className="space-y-6 text-lg text-white/75 leading-relaxed">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>
                {t.p3a}<strong className="text-white/90">{t.p3strong}</strong>{t.p3b}
              </p>
              <p>{t.p4}</p>
            </div>
            </div>

            <div className="order-first lg:order-none lg:pt-1">
              <div className="relative mx-auto lg:mx-0 w-48 sm:w-64 lg:w-full max-w-xs">
                <div className="absolute -inset-3 rounded-[1.75rem] bg-primary/30 blur-2xl" aria-hidden="true" />
                <img
                  src={asset('/antonyaddy1.jpg')}
                  alt={locale === 'en' ? 'Antony Addy, generative AI trainer' : 'Antony Addy, formateur en IA générative'}
                  width={960}
                  height={960}
                  loading="lazy"
                  className="image-settle relative w-full aspect-square rounded-[1.5rem] object-cover ring-1 ring-white/15 shadow-2xl"
                />
              </div>

              <ul className="mx-auto lg:mx-0 mt-6 w-full max-w-xs space-y-1.5 text-sm">
                <li>
                  <a href="mailto:formations@antonyaddy.com" className="flex items-center gap-3 rounded-lg px-3 py-2 text-white/80 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ia-navy">
                    <Mail className="h-4 w-4 text-primary shrink-0" />
                    <span>formations@antonyaddy.com</span>
                  </a>
                </li>
                <li>
                  <a href={whatsappUrl(locale)} target="_blank" rel="noopener noreferrer nofollow" className="flex items-center gap-3 rounded-lg px-3 py-2 text-white/80 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ia-navy">
                    <MessageCircle className="h-4 w-4 text-primary shrink-0" />
                    <span>WhatsApp<span className="sr-only">{locale === 'en' ? ' (opens in a new tab)' : " (s'ouvre dans un nouvel onglet)"}</span></span>
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/antonyaddy/" target="_blank" rel="noopener noreferrer nofollow" className="flex items-center gap-3 rounded-lg px-3 py-2 text-white/80 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ia-navy">
                    <Linkedin className="h-4 w-4 text-primary shrink-0" />
                    <span>LinkedIn<span className="sr-only">{locale === 'en' ? ' (opens in a new tab)' : " (s'ouvre dans un nouvel onglet)"}</span></span>
                  </a>
                </li>
                <li className="flex items-center gap-3 px-3 py-2 text-white/60">
                  <MapPin className="h-4 w-4 text-primary shrink-0" />
                  <span>Fréjus · Cannes, France</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Grid */}
      <section className="py-14 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.expertiseEyebrow}
            title={t.expertiseTitle}
            description={t.expertiseDesc}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6" data-reveal-group>
            {t.expertise.map((item, index) => {
              const Icon = EXPERTISE_ICONS[index];
              return (
                <div key={item.title} className="card-surface p-6 text-center" data-reveal>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl mx-auto mb-4 ${EXPERTISE_TONES[index]}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="py-14 sm:py-24 bg-secondary/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t.qualEyebrow} title={t.qualTitle} className="mx-auto" />

          <div className="card-surface p-6 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-5">{t.qualHeading}</h3>
                <ul className="space-y-3.5">
                  {t.qualifications.map((qualification) => (
                    <li key={qualification} className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-warm-deep mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{qualification}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-5">{t.approachHeading}</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t.approach1}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {t.approach2}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-14 sm:py-24 bg-ia-gradient text-white overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid-dark" />
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">{t.ctaTitle}</h2>
          <p className="text-xl mb-8 text-white/85">
            {t.ctaSub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={CONTACT_URL} onClick={handleNavClick}>
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-none">
                {t.ctaContact}
              </Button>
            </a>
            <Link to={lp('/formations')} onClick={handleNavClick}>
              <Button variant="outline" size="lg" className="border-white/30 text-white bg-white/10 hover:bg-white hover:text-primary backdrop-blur-sm">
                {t.ctaTraining}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default APropos;
