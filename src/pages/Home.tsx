import { Link } from 'react-router-dom';
import { MessageSquare, ImageIcon, Workflow, FileSpreadsheet, Building2, User, ShieldCheck, ArrowRight, ArrowUpRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import HeroSection from '../components/home/HeroSection';
import ShowreelSection from '../components/home/ShowreelSection';
import SectionHeading from '../components/SectionHeading';
import SkillDemo from '../components/SkillDemo';
import CtaComposer from '../components/CtaComposer';
import { Button } from '../components/ui/button';
import { getCreations } from '../lib/creations';
import { useLocale, localizePath, useT, type Locale } from '@/i18n';
import { CONTACT_URL, PERSON_REF, BUSINESS_REF, SITE_URL, siteUrl, whatsappUrl } from '@/lib/site';

const PILLAR_ICONS = [MessageSquare, ImageIcon, Workflow, FileSpreadsheet];
const PILLAR_TONES = ['bg-primary/10 text-primary', 'bg-warm/20 text-warm-deep', 'bg-foreground/[0.07] text-foreground', 'bg-primary/10 text-primary'];

const CONTENT = {
  fr: {
    seoTitle: 'Formation IA Générative en Entreprise | Antony Addy',
    seoDesc: "Formations pratiques en IA générative (ChatGPT, Claude, Gemini, Perplexity) pour entreprises et indépendants, par un formateur certifié d'État — en français ou en anglais.",
    keywords: ["formation IA générative", "formation ChatGPT entreprise", "formateur intelligence artificielle", "prompt engineering formation", "formation Gemini", "formation IA responsable", "formation IA RGPD", "formation AI Act", "formation IA OPCO", "formation IA Fréjus", "formation IA Cannes", "formation IA en anglais", "formation IA bilingue"],
    pillarsEyebrow: 'Compétences',
    pillarsTitle: 'Quatre compétences clés, quatre usages concrets',
    pillarsDesc: "Chaque formation part d'un besoin réel : gagner du temps, produire plus vite, décider mieux",
    pillars: [
      { title: "IA conversationnelle & prompt engineering", description: "Utiliser ChatGPT, Claude, Gemini, Grok ou Perplexity efficacement : formuler les bonnes consignes, structurer un échange et obtenir des résultats fiables pour la rédaction, la recherche, l'organisation du travail et l'aide à la décision.", link: { to: "/diagnostic", label: "Faire le diagnostic IA responsable" } },
      { title: "Création visuelle par IA", description: "Générer des images, des vidéos et des voix off avec des outils comme Google Flow, ElevenLabs, ChatGPT, Grok Imagine ou Canva pour la communication, le marketing et la création de contenu, sans compétences graphiques préalables.", link: { to: "/ressources#prompt-visuel", label: "Guide : bien prompter le visuel" } },
      { title: "Automatisation & agents IA", description: "Connecter l'IA à vos outils du quotidien pour automatiser les tâches répétitives — tri d'emails, comptes rendus, veille, reporting — grâce à des agents IA, des plus simples jusqu'aux agents conçus avec Claude Code.", link: { to: "/ressources#automatisation", label: "Guide : identifier une tâche à automatiser" } },
      { title: "IA intégrée à la bureautique", description: "Exploiter Gemini (Google Workspace) ou Copilot (Microsoft 365) directement dans vos documents, et créer présentations et documents avec Gamma.app, pour rédiger, synthétiser et analyser plus vite.", link: { to: "/ressources#bureautique", label: "Bibliothèque de prompts" } },
    ],
    responsibleTitle: 'Un cadre responsable, à chaque formation',
    responsibleBody: "Risques éthiques et juridiques, protection des données personnelles (RGPD), AI Act européen, fiabilité des réponses générées : chaque module intègre un temps dédié pour développer un regard critique et un usage sécurisé de l'IA, pas seulement sa prise en main technique.",
    responsibleCta: "Évaluer la maturité IA responsable de mon organisation",
    moreCta: 'Découvrir le détail des formations',
    audienceEyebrow: 'Pour qui',
    audienceTitle: 'Deux publics, une même exigence',
    audienceDesc: "Deux approches — un même objectif : rendre l'IA générative utile au quotidien",
    companyTitle: 'Entreprises',
    companyBody: "Formez vos équipes à un usage sûr et productif de l'IA générative : cadrage des usages, ateliers pratiques adaptés à chaque métier (RH, marketing, support, direction) et montée en compétence collective.",
    companyFoot: 'Formations en intra, sur site ou à distance →',
    soloTitle: 'Indépendants',
    soloBody: "Gagnez du temps et de la clarté dans votre activité : apprenez à utiliser l'IA générative pour la rédaction, la création de contenu et l'organisation, avec un accompagnement individuel adapté à votre métier.",
    soloFoot: 'Sessions individuelles, en visio ou en présentiel →',
    journeyBadge: 'Mon parcours',
    journeyQuote: "« J'utilise l'intelligence artificielle générative au quotidien dans mon activité de formateur — préparation de supports, automatisation de tâches, création de contenus et d'outils pédagogiques. »",
    journeyBody: "Depuis 2023, je forme équipes et indépendants à ces usages concrets, avec l'exigence pédagogique d'un Formateur Professionnel d'Adultes certifié depuis 2017, qui accompagne entreprises et indépendants depuis plus de 20 ans.",
    journeyCta: 'En savoir plus sur mon parcours',
    year2017: "Formateur Professionnel d'Adultes certifié d'État",
    year2023: "Premières formations en IA générative",
    worksEyebrow: 'Réalisations',
    worksTitle: "Des plateformes que j'ai conçues avec l'IA",
    worksDesc: "La meilleure preuve de ce que l'IA générative permet : ces plateformes d'apprentissage de l'anglais, dont ma suite Fluentory, je les ai imaginées, développées et mises en ligne moi-même, en m'appuyant sur l'IA.",
    discover: 'Découvrir le site',
    ctaTitle: "Prêt à passer à l'action avec l'IA générative ?",
    ctaSub: "Discutons de vos besoins et construisons ensemble un programme de formation sur mesure",
    ctaQuote: 'Demander un devis',
    ctaWhatsApp: 'Consultation WhatsApp',
    ctaIdeas: [
      "Former mon équipe commerciale à rédiger avec l'IA",
      'Un atelier IA responsable pour notre comité de direction',
      'Automatiser nos comptes rendus de réunion',
      'Apprendre à créer nos visuels avec l’IA',
    ],
  },
  en: {
    seoTitle: 'Generative AI Training for Business | Antony Addy',
    seoDesc: "Practical generative-AI training (ChatGPT, Claude, Gemini, Perplexity) for companies and independent professionals, by a state-certified trainer — in French or English.",
    keywords: ["generative AI training", "ChatGPT training for business", "AI trainer France", "prompt engineering training", "Gemini training", "responsible AI training", "AI GDPR training", "EU AI Act training", "bilingual AI trainer", "generative AI training in English", "corporate AI workshop France", "AI training Cannes"],
    pillarsEyebrow: 'Skills',
    pillarsTitle: 'Four key skills, four concrete uses',
    pillarsDesc: "Every course starts from a real need: save time, produce faster, decide better",
    pillars: [
      { title: "Conversational AI & prompt engineering", description: "Use ChatGPT, Claude, Gemini, Grok or Perplexity effectively: write the right instructions, structure an exchange and get reliable results for writing, research, organising work and supporting decisions.", link: { to: "/diagnostic", label: "Take the responsible-AI check" } },
      { title: "AI visual creation", description: "Generate images, videos and voice-overs with tools like Google Flow, ElevenLabs, ChatGPT, Grok Imagine or Canva for communication, marketing and content creation — no prior design skills required.", link: { to: "/ressources#prompt-visuel", label: "Guide: prompting visuals well" } },
      { title: "Automation & AI agents", description: "Connect AI to your everyday tools to automate repetitive tasks — email triage, meeting notes, monitoring, reporting — with AI agents, from simple ones to agents built with Claude Code.", link: { to: "/ressources#automatisation", label: "Guide: spot a task to automate" } },
      { title: "AI inside your office suite", description: "Put Gemini (Google Workspace) or Copilot (Microsoft 365) to work right inside your documents, and build presentations and documents with Gamma.app, to write, summarise and analyse faster.", link: { to: "/ressources#bureautique", label: "Prompt library" } },
    ],
    responsibleTitle: 'A responsible framework, in every course',
    responsibleBody: "Ethical and legal risks, personal-data protection (GDPR), the EU AI Act, the reliability of generated answers: every module sets aside dedicated time to build a critical eye and safe, secure AI use — not just the technical how-to.",
    responsibleCta: "Assess my organisation's responsible-AI maturity",
    moreCta: 'See the training in detail',
    audienceEyebrow: 'Who it’s for',
    audienceTitle: 'Two audiences, one standard',
    audienceDesc: "Two approaches — one goal: make generative AI genuinely useful day to day",
    companyTitle: 'Companies',
    companyBody: "Train your teams for safe, productive use of generative AI: framing appropriate uses, hands-on workshops tailored to each role (HR, marketing, support, management) and collective upskilling.",
    companyFoot: 'In-house training, on-site or remote →',
    soloTitle: 'Independent professionals',
    soloBody: "Gain time and clarity in your work: learn to use generative AI for writing, content creation and organisation, with one-to-one coaching tailored to your field.",
    soloFoot: 'One-to-one sessions, online or in person →',
    journeyBadge: 'My background',
    journeyQuote: "“I use generative AI every day in my work as a trainer — preparing materials, automating tasks, creating teaching content and tools.”",
    journeyBody: "Since 2023 I've been training teams and independent professionals in these concrete uses, with the teaching standards of an adult-education trainer certified since 2017, who has supported businesses for over 20 years.",
    journeyCta: 'More about my background',
    year2017: "State-certified adult-education trainer",
    year2023: "First generative-AI training",
    worksEyebrow: 'Work',
    worksTitle: "Platforms I built with AI",
    worksDesc: "The best proof of what generative AI makes possible: these English-learning platforms, including my Fluentory suite — I imagined, built and shipped them myself, with the help of AI.",
    discover: 'Visit the site',
    ctaTitle: "Ready to take action with generative AI?",
    ctaSub: "Let's talk through your needs and build a tailor-made training programme together",
    ctaQuote: 'Get a quote',
    ctaWhatsApp: 'WhatsApp consultation',
    ctaIdeas: [
      'Train my sales team to write with AI',
      'A responsible-AI workshop for our leadership team',
      'Automate our meeting notes',
      'Learn to create our visuals with AI',
    ],
  },
} satisfies Record<Locale, unknown>;

const buildJsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": locale === 'en' ? "Antony Addy — Generative AI Training" : "Antony Addy — Formation IA Générative",
  "description": locale === 'en'
    ? "Generative-AI training for companies and independent professionals, delivered in French or English"
    : "Formations en intelligence artificielle générative pour entreprises et indépendants, animées en français ou en anglais",
  "url": siteUrl('/'),
  "logo": "https://www.antonyaddy.com/brand/antony-addy-logo.png",
  "image": `${SITE_URL}/antonyaddy1.jpg`,
  "email": "formations@antonyaddy.com",
  "sameAs": ["https://www.linkedin.com/in/antonyaddy/"],
  "founder": PERSON_REF,
  "parentOrganization": BUSINESS_REF,
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Fréjus",
    "addressRegion": "Provence-Alpes-Côte d'Azur",
    "postalCode": "83600",
    "addressCountry": "FR"
  },
  "areaServed": ["France", "Var", "Alpes-Maritimes"],
  "serviceType": "Formation IA Générative",
  "availableLanguage": ["fr", "en"],
  "inLanguage": locale,
});

const Home = () => {
  const locale = useLocale();
  const t = useT(CONTENT) as typeof CONTENT['fr'];
  const creations = getCreations(locale);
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

      <HeroSection />

      {/* Pillars */}
      <section className="relative py-14 sm:py-24 bg-background overflow-hidden">
        <div className="motion-drift absolute inset-x-0 top-0 h-96 bg-dot-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.pillarsEyebrow}
            title={t.pillarsTitle}
            description={t.pillarsDesc}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6" data-reveal-group>
            {t.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index];
              return (
                <div
                  key={pillar.title}
                  className="card-surface relative overflow-hidden p-6 sm:p-8"
                  data-reveal
                >
                  <SkillDemo kind={index as 0 | 1 | 2 | 3} />
                  <h3 className="relative flex items-center gap-2.5 font-display text-lg font-semibold text-foreground mb-3 pr-10">
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${PILLAR_TONES[index]}`}><Icon className="h-4 w-4" /></span>
                    {pillar.title}
                  </h3>
                  <p className="relative text-muted-foreground text-sm leading-relaxed">{pillar.description}</p>
                  {pillar.link && (
                    <Link to={lp(pillar.link.to)} className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                      {pillar.link.label}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Cross-cutting: responsible use, ethics, RGPD */}
          <div className="mt-5 sm:mt-6 relative overflow-hidden rounded-2xl border border-warm/25 bg-warm/5 p-6 sm:p-8" data-reveal>
            <div className="absolute inset-0 bg-dot-grid opacity-60" />
            <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-warm text-warm-foreground shadow-glow-warm">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">{t.responsibleTitle}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {t.responsibleBody}
                </p>
                <Link to={lp('/diagnostic')} onClick={handleNavClick} className="inline-flex items-center gap-1.5 text-sm font-medium text-warm-deep hover:underline">
                  {t.responsibleCta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to={lp('/formations')} onClick={handleNavClick}>
              <Button size="lg">
                {t.moreCta}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <ShowreelSection />

      {/* Audience split */}
      <section className="py-14 sm:py-24 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.audienceEyebrow}
            title={t.audienceTitle}
            description={t.audienceDesc}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8" data-reveal-group>
            <div className="card-surface p-8 sm:p-10" data-reveal>
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary mb-6">
                <Building2 className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-foreground mb-3">{t.companyTitle}</h3>
              <p className="text-muted-foreground leading-relaxed mb-5">
                {t.companyBody}
              </p>
              <p className="text-sm font-medium text-primary">{t.companyFoot}</p>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-ia-navy p-8 sm:p-10 text-white shadow-card-hover" data-reveal>
              <div className="absolute inset-0 bg-dot-grid-dark" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-white mb-6">
                  <User className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-white mb-3">{t.soloTitle}</h3>
                <p className="text-white/70 leading-relaxed mb-5">
                  {t.soloBody}
                </p>
                <p className="text-sm font-medium text-primary-foreground/90">{t.soloFoot}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach teaser */}
      <section className="py-14 sm:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center" data-reveal-group>
            <div className="lg:col-span-8" data-reveal>
              <div className="inline-flex items-center gap-2 mb-4 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {t.journeyBadge}
              </div>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-foreground leading-snug mb-6">
                {t.journeyQuote}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {t.journeyBody}
              </p>
              <Link to={lp('/a-propos')} onClick={handleNavClick} className="inline-block mt-6">
                <Button variant="outline" size="lg">
                  {t.journeyCta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="lg:col-span-4" data-reveal>
              <div className="card-surface p-8 text-center">
                <div className="font-display text-5xl font-bold text-gradient mb-2">2017</div>
                <p className="text-sm text-muted-foreground">{t.year2017}</p>
                <div className="h-px bg-border my-6" />
                <div className="font-display text-5xl font-bold text-gradient-warm mb-2">2023</div>
                <p className="text-sm text-muted-foreground">{t.year2023}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Réalisations — plateformes construites avec l'IA (preuve concrète) */}
      <section className="py-14 sm:py-24 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.worksEyebrow}
            title={t.worksTitle}
            description={t.worksDesc}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6" data-reveal-group>
            {creations.map((c, index) => (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noopener"
                className="card-surface group relative flex flex-col overflow-hidden transition-shadow hover:shadow-card-hover"
                data-reveal
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${c.accent}`} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                      {c.tag}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">{c.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground flex-1">{c.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    {t.discover}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-14 sm:py-24 bg-ia-gradient text-white overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid-dark" />
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8" data-reveal="fade">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            {t.ctaTitle}
          </h2>
          <p className="text-xl mb-8 text-white/85">
            {t.ctaSub}
          </p>
          <CtaComposer ideas={t.ctaIdeas} label={t.ctaQuote} href={CONTACT_URL} onClick={handleNavClick} />
          <a
            href={whatsappUrl(locale)}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white"
          >
            {t.ctaWhatsApp}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
