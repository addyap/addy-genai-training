// Blog articles, FR + EN. Each article is served at /blog/<slug> and mirrored
// under /en/blog/<slug> (same slug, locale from the /en prefix). Adding an
// article here also needs its path in prerender.js and public/sitemap.xml.

import type { Locale } from '@/i18n';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] };

interface ArticleText {
  title: string;
  description: string;
  tag: string;
  blocks: Block[];
}

export interface ArticleSource {
  slug: string;
  /** ISO date of publication. */
  date: string;
  readingMinutes: number;
  /** Tailwind gradient classes for the card's top band. */
  accent: string;
  /** Internal routes (canonical French paths) offered at the end of the article. */
  related: { to: string; label: Record<Locale, string> }[];
  text: Record<Locale, ArticleText>;
}

export interface Article extends ArticleText {
  slug: string;
  path: string;
  date: string;
  readingMinutes: number;
  accent: string;
  related: { to: string; label: string }[];
}

const ARTICLES: ArticleSource[] = [
  {
    slug: 'fluentory-plateformes-creees-avec-ia',
    date: '2026-12-07',
    readingMinutes: 5,
    accent: 'from-blue-500 to-indigo-600',
    related: [
      { to: '/ressources', label: { fr: 'Voir toutes mes réalisations', en: 'See all my work' } },
      { to: '/formations', label: { fr: 'Découvrir les formations IA', en: 'Explore the AI training courses' } },
    ],
    text: {
      fr: {
        title: "Fluentory : comment j'ai créé mes plateformes d'apprentissage avec l'IA, en autofinancement",
        description: "Anglais à distance, Grammatica, ListenUp, ToeicPath, CLOE Prep, SpeakUp AI : les coulisses d'une suite d'outils pédagogiques conçue avec l'IA générative, sans levée de fonds ni subvention.",
        tag: 'Retour d’expérience',
        blocks: [
          { type: 'p', text: "Je suis formateur, pas développeur de métier. Pourtant, ces dernières années, j'ai conçu et mis en ligne une série de plateformes d'apprentissage de l'anglais, réunies sous le nom Fluentory. Je les ai imaginées, construites et publiées moi-même, en m'appuyant sur l'IA générative. Et toutes, à ce jour, sont entièrement autofinancées." },
          { type: 'h2', text: 'Ce que contient la suite' },
          { type: 'ul', items: [
            "Anglais à distance : des centaines d'exercices interactifs corrigés instantanément, pour les francophones.",
            "Grammatica : un guide de grammaire anglaise expliqué dans la langue maternelle de l'apprenant.",
            "ListenUp : de l'entraînement à la compréhension orale, avec des voix générées par IA.",
            "ToeicPath et CLOE Prep : des préparations calées sur le format réel de ces deux certifications.",
            "SpeakUp AI : un entraîneur d'expression orale qui réagit à ce que l'on dit à voix haute.",
          ] },
          { type: 'h2', text: "Pourquoi l'IA a tout changé" },
          { type: 'p', text: "Avant l'IA générative, une plateforme comme celles-ci demandait une équipe : développeurs, designers, rédacteurs, comédiens pour les enregistrements. Aujourd'hui, un formateur qui connaît bien son public peut porter seul un projet de ce type. L'IA m'aide à écrire le code, à produire et vérifier des centaines d'exercices, à générer des voix naturelles et à traduire les explications dans de nombreuses langues." },
          { type: 'p', text: "Elle ne remplace pas l'expertise pédagogique, elle la démultiplie. Les choix restent les miens : quelles erreurs cibler, dans quel ordre présenter une notion, quel ton adopter avec un apprenant qui doute. L'IA exécute vite ; c'est à moi de savoir ce qui mérite d'être construit et de vérifier que le résultat est juste." },
          { type: 'h2', text: 'Autofinancé : un choix, pas une contrainte' },
          { type: 'p', text: "Aucun de ces projets n'a bénéficié d'une levée de fonds ni d'une subvention. C'est possible justement parce que l'IA réduit drastiquement le coût de création : là où il fallait autrefois un budget de studio, il faut aujourd'hui surtout du temps, de la méthode et de la persévérance." },
          { type: 'p', text: "Cette indépendance a un avantage précieux : chaque décision est prise en pensant d'abord à l'apprenant, sans pression extérieure pour aller plus vite ou monétiser à tout prix." },
          { type: 'h2', text: 'Ce que cela change pour mes formations' },
          { type: 'p', text: "Quand je forme une équipe à l'IA générative, je ne parle pas de théorie. Je montre ce que j'ai moi-même construit, les erreurs que j'ai commises et les méthodes qui fonctionnent. C'est la meilleure garantie que les usages que j'enseigne sont réalistes, testés et utiles au quotidien." },
        ],
      },
      en: {
        title: 'Fluentory: how I built my learning platforms with AI, fully self-funded',
        description: 'Anglais à distance, Grammatica, ListenUp, ToeicPath, CLOE Prep, SpeakUp AI: behind the scenes of a suite of learning tools built with generative AI, with no outside investment or grants.',
        tag: 'Case study',
        blocks: [
          { type: 'p', text: "I'm a trainer, not a developer by trade. Yet over the past few years I've designed and launched a series of English-learning platforms, brought together under the Fluentory name. I imagined, built and shipped them myself, with the help of generative AI. And all of them, to date, are entirely self-funded." },
          { type: 'h2', text: "What's in the suite" },
          { type: 'ul', items: [
            'Anglais à distance: hundreds of interactive exercises graded instantly, for French speakers.',
            "Grammatica: an English-grammar guide explained in the learner's own language.",
            'ListenUp: listening practice, with AI-generated voices.',
            'ToeicPath and CLOE Prep: preparation matched to the real format of both certifications.',
            'SpeakUp AI: a speaking coach that responds to what you say out loud.',
          ] },
          { type: 'h2', text: 'Why AI changed everything' },
          { type: 'p', text: 'Before generative AI, platforms like these needed a team: developers, designers, writers, voice actors for the recordings. Today, a trainer who knows their learners well can carry a project like this alone. AI helps me write the code, produce and check hundreds of exercises, generate natural voices and translate explanations into many languages.' },
          { type: 'p', text: "It doesn't replace teaching expertise; it multiplies it. The choices stay mine: which mistakes to target, in what order to introduce an idea, what tone to take with a learner who's unsure of themselves. AI works fast; my job is to know what's worth building and to check that the result is right." },
          { type: 'h2', text: 'Self-funded: a choice, not a constraint' },
          { type: 'p', text: "None of these projects has received outside investment or a grant. That's possible precisely because AI dramatically lowers the cost of building: where you once needed a studio budget, you now mostly need time, method and persistence." },
          { type: 'p', text: 'That independence has one precious advantage: every decision is made with the learner in mind first, with no outside pressure to rush or to monetise at all costs.' },
          { type: 'h2', text: 'What it means for my training' },
          { type: 'p', text: "When I train a team in generative AI, I'm not talking theory. I show what I've built myself, the mistakes I made and the methods that work. It's the best guarantee that what I teach is realistic, tested and useful day to day." },
        ],
      },
    },
  },
  {
    slug: 'kahoot-ia-quiz-pedagogique',
    date: '2026-12-07',
    readingMinutes: 4,
    accent: 'from-violet-500 to-purple-600',
    related: [
      { to: '/formations', label: { fr: 'Découvrir les formations IA', en: 'Explore the AI training courses' } },
      { to: '/ressources', label: { fr: 'Prompts et ressources gratuites', en: 'Free prompts and resources' } },
    ],
    text: {
      fr: {
        title: "Kahoot et l'IA : créer un quiz pédagogique en quelques minutes",
        description: "Kahoot n'est pas un outil d'IA à proprement parler, mais ses fonctions d'IA font gagner un temps précieux pour créer quiz et jeux pédagogiques. Méthode et bonnes pratiques de formateur.",
        tag: 'Tutoriel',
        blocks: [
          { type: 'p', text: "Kahoot n'est pas, à la base, un outil d'intelligence artificielle : c'est une plateforme de quiz interactifs que les participants rejoignent depuis leur téléphone. Mais elle intègre désormais des fonctions d'IA qui changent la façon de préparer une séance. Je l'utilise régulièrement pour créer des activités et des jeux pédagogiques, et voici comment j'en tire le meilleur parti." },
          { type: 'h2', text: "Ce que l'IA de Kahoot sait faire" },
          { type: 'p', text: "À partir d'un sujet ou d'un document de cours, l'assistant de Kahoot propose une série de questions avec leurs réponses. On part ainsi d'un brouillon complet plutôt que d'une page blanche, ce qui réduit la préparation de plusieurs dizaines de minutes à quelques minutes." },
          { type: 'h2', text: 'Ma méthode en quatre étapes' },
          { type: 'ul', items: [
            "Définir l'objectif : réviser du vocabulaire, vérifier la compréhension d'une notion, lancer une discussion. Un quiz sans objectif clair reste un simple divertissement.",
            "Générer un premier jet avec l'IA, à partir d'un sujet précis ou de mon propre support de cours.",
            "Relire chaque question : l'IA peut proposer une réponse ambiguë, un distracteur trop évident ou un niveau inadapté. C'est l'étape qu'on ne saute jamais.",
            "Ajuster au public : reformuler avec les mots du groupe, ajouter un exemple tiré de leur métier, varier les formats (vrai/faux, choix multiple, sondage).",
          ] },
          { type: 'h2', text: "Pourquoi c'est efficace en formation" },
          { type: 'p', text: "Le jeu crée de l'énergie et de la participation, même chez les plus réservés. Il donne aussi au formateur un retour immédiat : on voit en direct quelles notions sont acquises et lesquelles demandent une nouvelle explication." },
          { type: 'h2', text: "Le bon réflexe avec n'importe quel outil d'IA" },
          { type: 'p', text: "Kahoot illustre parfaitement ce que j'enseigne en formation : l'IA prépare, l'humain valide. Gagner du temps sur la production pour en consacrer davantage à la pédagogie, c'est là que l'IA apporte une vraie valeur." },
        ],
      },
      en: {
        title: 'Kahoot and AI: build a learning quiz in minutes',
        description: "Kahoot isn't an AI tool as such, but its AI features save precious time when creating quizzes and learning games. A trainer's method and best practices.",
        tag: 'How-to',
        blocks: [
          { type: 'p', text: "Kahoot isn't, at heart, an artificial-intelligence tool: it's an interactive-quiz platform that participants join from their phones. But it now includes AI features that change how you prepare a session. I use it regularly to create learning activities and games, and here's how I get the most out of it." },
          { type: 'h2', text: "What Kahoot's AI can do" },
          { type: 'p', text: "From a topic or a course document, Kahoot's assistant suggests a set of questions with their answers. You start from a full draft rather than a blank page, which cuts preparation from tens of minutes to a few." },
          { type: 'h2', text: 'My four-step method' },
          { type: 'ul', items: [
            'Set the goal: review vocabulary, check understanding of an idea, start a discussion. A quiz with no clear goal is just entertainment.',
            'Generate a first draft with AI, from a precise topic or my own course material.',
            'Review every question: AI can suggest an ambiguous answer, a distractor that is too obvious or the wrong level. This is the step you never skip.',
            "Adapt to the group: rephrase in the group's own words, add an example from their job, vary the formats (true/false, multiple choice, poll).",
          ] },
          { type: 'h2', text: 'Why it works in training' },
          { type: 'p', text: 'Games create energy and participation, even from the quietest people. They also give the trainer instant feedback: you see live which ideas have landed and which need explaining again.' },
          { type: 'h2', text: 'The right habit with any AI tool' },
          { type: 'p', text: "Kahoot is a perfect example of what I teach: AI prepares, people check. Saving time on production to spend more of it on teaching is where AI brings real value." },
        ],
      },
    },
  },
  {
    slug: 'site-claude-decap-cms-decapbridge',
    date: '2026-12-07',
    readingMinutes: 5,
    accent: 'from-emerald-500 to-teal-600',
    related: [
      { to: '/a-propos', label: { fr: 'Mes domaines pratiqués', en: 'The fields I practise' } },
      { to: '/formations', label: { fr: 'Découvrir les formations IA', en: 'Explore the AI training courses' } },
    ],
    text: {
      fr: {
        title: 'Un site créé avec Claude, modifiable sans coder grâce à Decap CMS et DecapBridge',
        description: "Créer un site avec l'IA, c'est rapide. Le rendre modifiable par quelqu'un qui ne code pas, c'est l'étape qui manque souvent. Retour d'expérience sur l'intégration de Decap CMS via DecapBridge.",
        tag: 'Retour d’expérience',
        blocks: [
          { type: 'p', text: "Avec Claude, construire un site web moderne et rapide est devenu accessible à un non-développeur. Mais une question revient toujours une fois le site en ligne : comment modifier un texte, ajouter une actualité ou changer une photo sans repasser par le code ? C'est là qu'intervient un CMS, un outil de gestion de contenu. J'ai récemment intégré Decap CMS, via DecapBridge, sur un site créé avec Claude." },
          { type: 'h2', text: 'Le problème des sites générés par IA' },
          { type: 'p', text: "Un site produit avec l'IA est souvent un site statique : des fichiers rapides, sûrs et peu coûteux à héberger. En revanche, chaque modification passe par le code. Pour la personne qui gère le site au quotidien, c'est un frein réel." },
          { type: 'h2', text: 'Decap CMS : une interface d’édition sur un site statique' },
          { type: 'p', text: "Decap CMS est un CMS open source qui ajoute une interface d'administration à un site statique. Les contenus restent stockés dans le dépôt du site, sous forme de fichiers ; l'éditeur, lui, voit simplement des formulaires : titre, texte, image, date." },
          { type: 'h2', text: 'DecapBridge : la connexion sans compte développeur' },
          { type: 'p', text: "Pour que Decap CMS puisse enregistrer les modifications, il faut un service d'authentification. DecapBridge joue ce rôle : il permet d'inviter des éditeurs qui se connectent simplement, sans avoir besoin de compte sur la plateforme où le code est hébergé." },
          { type: 'h2', text: "Ce que j'en retiens" },
          { type: 'ul', items: [
            "L'IA accélère énormément la construction du site et même l'intégration du CMS, à condition de savoir décrire précisément ce qu'on veut.",
            "Penser dès le départ à qui modifiera le site, et comment : c'est ce qui fait la différence entre un beau prototype et un outil réellement utilisé.",
            "Tester l'expérience de l'éditeur soi-même, de la connexion à la publication, avant de confier le site.",
          ] },
          { type: 'p', text: "C'est le type de projet concret que je partage en formation : l'IA ne sert pas qu'à rédiger des textes, elle permet aussi de livrer des outils complets et autonomes." },
        ],
      },
      en: {
        title: 'A website built with Claude, editable without code thanks to Decap CMS and DecapBridge',
        description: "Building a site with AI is quick. Making it editable by someone who doesn't code is the step that's often missing. Lessons from integrating Decap CMS through DecapBridge.",
        tag: 'Case study',
        blocks: [
          { type: 'p', text: "With Claude, building a modern, fast website has become possible for a non-developer. But once the site is live, one question always comes up: how do you change a piece of text, add a news item or swap a photo without going back into the code? That's where a CMS, a content management system, comes in. I recently integrated Decap CMS, through DecapBridge, on a site built with Claude." },
          { type: 'h2', text: 'The problem with AI-built sites' },
          { type: 'p', text: 'A site produced with AI is often a static site: files that are fast, secure and cheap to host. On the other hand, every change goes through the code. For whoever runs the site day to day, that is a real obstacle.' },
          { type: 'h2', text: 'Decap CMS: an editing interface on a static site' },
          { type: 'p', text: 'Decap CMS is an open-source CMS that adds an admin interface to a static site. The content stays stored in the site\'s repository, as files; the editor simply sees forms: title, text, image, date.' },
          { type: 'h2', text: 'DecapBridge: sign-in without a developer account' },
          { type: 'p', text: 'For Decap CMS to save changes, it needs an authentication service. DecapBridge plays that role: it lets you invite editors who sign in simply, without needing an account on the platform where the code is hosted.' },
          { type: 'h2', text: 'What I took away' },
          { type: 'ul', items: [
            'AI speeds up building the site enormously, and even the CMS integration, as long as you can describe precisely what you want.',
            'Think from the start about who will edit the site, and how: that is what separates a nice prototype from a tool people actually use.',
            "Test the editor's experience yourself, from sign-in to publishing, before handing the site over.",
          ] },
          { type: 'p', text: "It's the kind of concrete project I share in training: AI isn't only for writing text, it also lets you deliver complete, self-sufficient tools." },
        ],
      },
    },
  },
  {
    slug: 'chatgpt-claude-perplexity-grok-manus-lequel-choisir',
    date: '2026-12-07',
    readingMinutes: 6,
    accent: 'from-amber-500 to-orange-600',
    related: [
      { to: '/ressources', label: { fr: 'Prompts prêts à l’emploi', en: 'Ready-to-use prompts' } },
      { to: '/formations', label: { fr: 'Découvrir les formations IA', en: 'Explore the AI training courses' } },
    ],
    text: {
      fr: {
        title: 'ChatGPT, Claude, Gemini, Perplexity, Grok, Manus, Gamma : quel outil d’IA pour quel usage ?',
        description: "Il n'existe pas de meilleur outil d'IA, seulement des outils adaptés à chaque tâche. Le guide pratique d'un formateur qui les utilise au quotidien.",
        tag: 'Guide',
        blocks: [
          { type: 'p', text: "« Lequel faut-il utiliser ? » C'est la question qu'on me pose le plus souvent en formation. La réponse honnête : aucun outil n'est le meilleur partout. Chacun a ses points forts, et l'essentiel est de savoir lequel sortir pour quelle tâche. Voici comment je les utilise au quotidien." },
          { type: 'h2', text: 'Pour rédiger et réfléchir : ChatGPT, Claude et Gemini' },
          { type: 'ul', items: [
            "ChatGPT : le couteau suisse. Polyvalent, il rédige, résume, reformule et crée aussi des images. Un excellent point de départ.",
            "Claude : mon choix pour les textes longs et nuancés, l'analyse de documents et le développement. C'est avec Claude Code que je conçois mes propres outils.",
            "Gemini : pertinent pour qui travaille dans Google Workspace, puisqu'il s'intègre directement à Gmail, Docs et Sheets.",
          ] },
          { type: 'h2', text: "Pour chercher une information fiable : Perplexity" },
          { type: 'p', text: "Perplexity est conçu pour la recherche : il cite ses sources, ce qui permet de vérifier chaque affirmation. C'est mon outil pour une veille rapide ou pour préparer un sujet que je connais mal." },
          { type: 'h2', text: "Pour l'actualité et la création visuelle : Grok" },
          { type: 'p', text: "Grok est utile pour suivre l'actualité et les tendances du moment, et Grok Imagine permet de générer des images et des vidéos. À utiliser avec un regard critique, comme toute source d'actualité." },
          { type: 'h2', text: 'Pour déléguer une tâche complète : Manus' },
          { type: 'p', text: "Manus est un agent : on ne lui pose pas une question, on lui confie une mission en plusieurs étapes (rechercher, comparer, produire un document). C'est un aperçu de ce que deviennent les assistants IA, avec une règle d'or : vérifier le résultat avant de l'utiliser." },
          { type: 'h2', text: 'Pour présenter et animer : Gamma et Kahoot' },
          { type: 'p', text: "Gamma transforme un plan en présentation ou en document mis en page en quelques minutes. Kahoot, avec ses fonctions d'IA, prépare des quiz pour rendre une séance participative." },
          { type: 'h2', text: 'La règle qui vaut pour tous' },
          { type: 'p', text: "Quel que soit l'outil, la qualité du résultat dépend de la qualité de la consigne, et rien ne remplace la relecture humaine. Ne partagez jamais de données confidentielles sans connaître la politique de l'outil. C'est exactement ce que je travaille avec les équipes en formation : choisir le bon outil, bien le piloter, et l'utiliser de façon responsable." },
        ],
      },
      en: {
        title: 'ChatGPT, Claude, Gemini, Perplexity, Grok, Manus, Gamma: which AI tool for which job?',
        description: "There's no best AI tool, only the right tool for each task. A practical guide from a trainer who uses them every day.",
        tag: 'Guide',
        blocks: [
          { type: 'p', text: "\"Which one should I use?\" It's the question I'm asked most in training. The honest answer: no tool is best at everything. Each has its strengths, and what matters is knowing which one to reach for, for which task. Here's how I use them day to day." },
          { type: 'h2', text: 'For writing and thinking: ChatGPT, Claude and Gemini' },
          { type: 'ul', items: [
            'ChatGPT: the Swiss Army knife. Versatile, it writes, summarises, rephrases and also creates images. An excellent starting point.',
            'Claude: my choice for long, nuanced writing, document analysis and development. Claude Code is what I use to build my own tools.',
            'Gemini: a good fit for anyone working in Google Workspace, since it plugs straight into Gmail, Docs and Sheets.',
          ] },
          { type: 'h2', text: 'For reliable research: Perplexity' },
          { type: 'p', text: 'Perplexity is built for research: it cites its sources, so you can check every claim. It\'s my tool for quick monitoring or for preparing a topic I don\'t know well.' },
          { type: 'h2', text: 'For current events and visuals: Grok' },
          { type: 'p', text: "Grok is useful for keeping up with the news and current trends, and Grok Imagine generates images and videos. Use it with a critical eye, as with any news source." },
          { type: 'h2', text: 'For handing over a whole task: Manus' },
          { type: 'p', text: "Manus is an agent: you don't ask it a question, you give it a multi-step assignment (research, compare, produce a document). It's a glimpse of where AI assistants are heading, with one golden rule: check the result before you use it." },
          { type: 'h2', text: 'For presenting and engaging: Gamma and Kahoot' },
          { type: 'p', text: "Gamma turns an outline into a laid-out presentation or document in minutes. Kahoot, with its AI features, prepares quizzes that make a session interactive." },
          { type: 'h2', text: 'The rule that applies to all of them' },
          { type: 'p', text: "Whatever the tool, the quality of the result depends on the quality of the instruction, and nothing replaces a human review. Never share confidential data without knowing the tool's policy. That's exactly what I work on with teams in training: choosing the right tool, steering it well, and using it responsibly." },
        ],
      },
    },
  },
];

export const ARTICLE_SLUGS = ARTICLES.map((a) => a.slug);

export const articlePath = (slug: string) => `/blog/${slug}`;

const localize = (a: ArticleSource, locale: Locale): Article => ({
  ...a.text[locale],
  slug: a.slug,
  path: articlePath(a.slug),
  date: a.date,
  readingMinutes: a.readingMinutes,
  accent: a.accent,
  related: a.related.map((r) => ({ to: r.to, label: r.label[locale] })),
});

/** All articles for a locale, newest first. */
export function getArticles(locale: Locale): Article[] {
  return [...ARTICLES].sort((x, y) => y.date.localeCompare(x.date)).map((a) => localize(a, locale));
}

export function getArticle(slug: string, locale: Locale): Article | undefined {
  const a = ARTICLES.find((x) => x.slug === slug);
  return a && localize(a, locale);
}
