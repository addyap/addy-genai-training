import type { Locale } from '@/i18n';

/**
 * What the hero's studio generates, one use case per team. Each artifact is a list of
 * blocks the studio lays out (skeleton), writes (word by word) and then checks.
 * Keep FR and EN in step, and keep the examples plausible and modest: they show what
 * a trained team does with one sentence, not invented company results.
 */

export type BlockKind = 'meta' | 'field' | 'title' | 'sub' | 'text' | 'item' | 'tags';

export interface Block {
  kind: BlockKind;
  /** For `field`: "Label|Value". */
  text: string;
  /** A source the answer points back to, shown once the studio checks it. */
  cite?: string;
}

export interface Scenario {
  id: 'lead' | 'sales' | 'hr' | 'comms';
  tab: string;
  /** Accent hue for the whole stage while this case is on screen. */
  hue: number;
  prompt: string;
  /** What the artifact is: shapes its frame. */
  frame: 'brief' | 'email' | 'doc' | 'post';
  blocks: Block[];
  /** Checks that pop once written; `{words}` becomes the real word count. */
  checks: string[];
}

export interface StudioCopy {
  label: string;
  steps: [string, string, string, string];
  send: string;
  agent: string;
  note: string;
  replay: string;
  scenarios: Scenario[];
}

export const STUDIO: Record<Locale, StudioCopy> = {
  fr: {
    label: 'Atelier · une phrase, un résultat',
    steps: ['Intention', 'Structure', 'Rédaction', 'Vérification'],
    send: 'Envoyer',
    agent: 'IA',
    note: 'Exemples de ce que vos équipes apprennent à faire en formation.',
    replay: 'Rejouer',
    scenarios: [
      {
        id: 'lead',
        tab: 'Direction',
        hue: 256,
        prompt: 'Résume ce rapport de 40 pages en 5 points pour mon équipe.',
        frame: 'brief',
        blocks: [
          { kind: 'meta', text: 'Synthèse · rapport-annuel.pdf · 40 pages' },
          { kind: 'title', text: "L'essentiel en 5 points" },
          { kind: 'item', text: 'Objectif annuel atteint, porté par deux marchés', cite: 'p. 4' },
          { kind: 'item', text: 'Trois priorités pour le prochain semestre', cite: 'p. 11' },
          { kind: 'item', text: 'Un risque à suivre : les délais fournisseurs', cite: 'p. 19' },
          { kind: 'item', text: "Deux postes à pourvoir avant l'été", cite: 'p. 26' },
          { kind: 'item', text: 'Une décision du comité attendue en juin', cite: 'p. 38' },
        ],
        checks: ['Chaque point cite sa page', '{words} mots', 'Prêt à partager'],
      },
      {
        id: 'sales',
        tab: 'Commercial',
        hue: 26,
        prompt: 'Relance ce client sans réponse depuis 3 semaines, ton courtois.',
        frame: 'email',
        blocks: [
          { kind: 'field', text: 'À|Claire Martin' },
          { kind: 'field', text: 'Objet|Notre proposition du 12 : on avance ?' },
          { kind: 'text', text: 'Bonjour Claire,' },
          { kind: 'text', text: 'Je reviens vers vous au sujet de notre proposition du 12. Avez-vous pu en parler avec votre équipe ?' },
          { kind: 'text', text: "Si c'est utile, je vous propose 15 minutes jeudi ou vendredi pour répondre à vos dernières questions." },
          { kind: 'text', text: 'Belle journée,' },
        ],
        checks: ['Ton courtois', '{words} mots', 'Prêt à envoyer'],
      },
      {
        id: 'hr',
        tab: 'RH',
        hue: 168,
        prompt: "Transforme mes notes d'entretien en fiche de poste claire.",
        frame: 'doc',
        blocks: [
          { kind: 'meta', text: "Fiche de poste · d'après vos notes" },
          { kind: 'title', text: 'Chargé·e de clientèle · CDI, Fréjus' },
          { kind: 'sub', text: 'Missions' },
          { kind: 'item', text: 'Accueillir et conseiller les clients, en boutique et au téléphone' },
          { kind: 'item', text: "Suivre chaque commande jusqu'à la livraison" },
          { kind: 'sub', text: 'Profil' },
          { kind: 'item', text: "Sens du service et de l'écoute" },
          { kind: 'item', text: 'Anglais courant, un vrai plus' },
        ],
        checks: ['Rédaction inclusive', 'Tient sur une page', 'Prête à publier'],
      },
      {
        id: 'comms',
        tab: 'Communication',
        hue: 330,
        prompt: 'Écris un post LinkedIn sur notre atelier IA de mardi.',
        frame: 'post',
        blocks: [
          { kind: 'field', text: 'Votre entreprise|à l’instant' },
          { kind: 'text', text: 'Mardi, toute l’équipe a passé la journée à apprendre à travailler avec l’IA générative.' },
          { kind: 'text', text: 'Le déclic : une bonne consigne vaut mieux que dix essais. Chacun est reparti avec ses propres cas d’usage, déjà testés.' },
          { kind: 'text', text: 'Prochaine étape : les partager avec tous nos clients.' },
          { kind: 'tags', text: '#IAgénérative #Formation #Équipe' },
        ],
        checks: ['Ton de votre marque', '{words} mots', '3 variantes prêtes'],
      },
    ],
  },
  en: {
    label: 'Studio · one sentence, one result',
    steps: ['Intent', 'Structure', 'Writing', 'Check'],
    send: 'Send',
    agent: 'AI',
    note: 'Examples of what your teams learn to do in training.',
    replay: 'Replay',
    scenarios: [
      {
        id: 'lead',
        tab: 'Leadership',
        hue: 256,
        prompt: 'Summarise this 40-page report into 5 points for my team.',
        frame: 'brief',
        blocks: [
          { kind: 'meta', text: 'Summary · annual-report.pdf · 40 pages' },
          { kind: 'title', text: 'What matters, in 5 points' },
          { kind: 'item', text: 'Annual target met, driven by two markets', cite: 'p. 4' },
          { kind: 'item', text: 'Three priorities for the next half-year', cite: 'p. 11' },
          { kind: 'item', text: 'One risk to watch: supplier lead times', cite: 'p. 19' },
          { kind: 'item', text: 'Two roles to fill before the summer', cite: 'p. 26' },
          { kind: 'item', text: 'A board decision expected in June', cite: 'p. 38' },
        ],
        checks: ['Every point cites its page', '{words} words', 'Ready to share'],
      },
      {
        id: 'sales',
        tab: 'Sales',
        hue: 26,
        prompt: 'Follow up with this client, silent for 3 weeks. Keep it polite.',
        frame: 'email',
        blocks: [
          { kind: 'field', text: 'To|Claire Martin' },
          { kind: 'field', text: 'Subject|Our proposal of the 12th: shall we go ahead?' },
          { kind: 'text', text: 'Hello Claire,' },
          { kind: 'text', text: 'I’m following up on our proposal of the 12th. Have you had a chance to discuss it with your team?' },
          { kind: 'text', text: 'If it helps, I can offer 15 minutes on Thursday or Friday to answer any last questions.' },
          { kind: 'text', text: 'Have a good day,' },
        ],
        checks: ['Polite tone', '{words} words', 'Ready to send'],
      },
      {
        id: 'hr',
        tab: 'HR',
        hue: 168,
        prompt: 'Turn my interview notes into a clear job description.',
        frame: 'doc',
        blocks: [
          { kind: 'meta', text: 'Job description · from your notes' },
          { kind: 'title', text: 'Customer advisor · permanent, Fréjus' },
          { kind: 'sub', text: 'The role' },
          { kind: 'item', text: 'Welcome and advise customers, in store and on the phone' },
          { kind: 'item', text: 'Follow every order through to delivery' },
          { kind: 'sub', text: 'You' },
          { kind: 'item', text: 'A real sense of service, and a good listener' },
          { kind: 'item', text: 'Fluent French, a real plus' },
        ],
        checks: ['Inclusive wording', 'Fits on one page', 'Ready to post'],
      },
      {
        id: 'comms',
        tab: 'Marketing',
        hue: 330,
        prompt: 'Write a LinkedIn post about Tuesday’s AI workshop.',
        frame: 'post',
        blocks: [
          { kind: 'field', text: 'Your company|just now' },
          { kind: 'text', text: 'On Tuesday the whole team spent the day learning to work with generative AI.' },
          { kind: 'text', text: 'The turning point: one good instruction beats ten attempts. Everyone left with their own use cases, already tested.' },
          { kind: 'text', text: 'Next step: sharing them with all our clients.' },
          { kind: 'tags', text: '#GenerativeAI #Training #Teamwork' },
        ],
        checks: ['Your brand’s voice', '{words} words', '3 variants ready'],
      },
    ],
  },
};
