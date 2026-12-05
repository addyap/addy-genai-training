/** Same as `Locale` in @/i18n; kept local so the Remotion film can import this file. */
type Locale = 'fr' | 'en';

/**
 * The hero canvas: what four AI agents build at once. Each tile is one piece of
 * everyday work made from one sentence. Positions are on a 940×720 board.
 * Keep FR and EN in step, and keep content modest (no invented results).
 */

export type TileKind = 'poster' | 'email' | 'chart' | 'slide' | 'voice' | 'sheet' | 'variants' | 'flow';
export type AgentId = 'text' | 'visual' | 'data' | 'voice';

export interface Tile {
  kind: TileKind;
  agent: AgentId;
  x: number; y: number; w: number; h: number;
  /** Depth on the board, px toward the viewer. */
  z: number;
  /** The instruction that makes it (shown in the hero's prompt box). */
  prompt: string;
}

export interface CanvasCopy {
  agents: Record<AgentId, string>;
  promptLabel: string;
  tiles: Tile[];
  poster: { title: string; meta: string };
  email: { to: string; subject: string; lines: string[] };
  chart: { title: string; labels: string[] };
  slide: { title: string; steps: string[] };
  voice: { label: string };
  sheet: { formula: string; rows: [string, string][] };
  variants: { label: string };
  flow: { nodes: [string, string, string]; status: string };
}

const LAYOUT: Omit<Tile, 'prompt'>[] = [
  { kind: 'poster',   agent: 'visual', x: 0,   y: 60,  w: 220, h: 300, z: 40 },
  { kind: 'email',    agent: 'text',   x: 250, y: 0,   w: 320, h: 178, z: 10 },
  { kind: 'chart',    agent: 'data',   x: 600, y: 40,  w: 300, h: 200, z: 60 },
  { kind: 'slide',    agent: 'text',   x: 250, y: 208, w: 320, h: 196, z: 80 },
  { kind: 'voice',    agent: 'voice',  x: 600, y: 270, w: 300, h: 120, z: 30 },
  { kind: 'variants', agent: 'visual', x: 0,   y: 390, w: 220, h: 230, z: 20 },
  { kind: 'sheet',    agent: 'data',   x: 250, y: 434, w: 320, h: 190, z: 50 },
  { kind: 'flow',     agent: 'voice',  x: 600, y: 420, w: 300, h: 170, z: 70 },
];

const PROMPTS: Record<Locale, string[]> = {
  fr: [
    "Une affiche pour l'atelier IA de mardi.",
    'Relance ce client, ton courtois.',
    'Un graphique des ventes par trimestre.',
    'Un plan de formation en 3 étapes.',
    'Une voix off de 20 secondes, en français.',
    'Quatre variantes de ce visuel.',
    'Classe ces demandes par service.',
    'Automatise le tri de nos emails.',
  ],
  en: [
    'A poster for Tuesday’s AI workshop.',
    'Follow up with this client, politely.',
    'A chart of sales by quarter.',
    'A 3-step training plan.',
    'A 20-second voice-over, in English.',
    'Four variants of this visual.',
    'Sort these requests by department.',
    'Automate sorting our emails.',
  ],
};

export const CANVAS: Record<Locale, CanvasCopy> = {
  fr: {
    agents: { text: 'IA · texte', visual: 'IA · visuel', data: 'IA · données', voice: 'IA · voix & flux' },
    promptLabel: 'Une phrase suffit',
    tiles: LAYOUT.map((t, i) => ({ ...t, prompt: PROMPTS.fr[i] })),
    poster: { title: 'Atelier IA', meta: 'Mardi · 9 h · salle Estérel' },
    email: { to: 'Claire Martin', subject: 'Notre proposition du 12 : on avance ?', lines: ['Bonjour Claire,', 'Je reviens vers vous au sujet de notre proposition.', 'Un point de 15 minutes jeudi ?'] },
    chart: { title: 'Ventes par trimestre', labels: ['T1', 'T2', 'T3', 'T4'] },
    slide: { title: 'Plan de formation', steps: ['Découvrir les outils', 'Pratiquer sur vos cas', 'Déployer en équipe'] },
    voice: { label: 'Voix off · FR · 0:20' },
    sheet: { formula: '=IA("classe par service")', rows: [['Devis formation', 'Commercial'], ['Facture de mars', 'Compta'], ['Accès Wi-Fi', 'Support'], ['Congés de juin', 'RH']] },
    variants: { label: '4 variantes' },
    flow: { nodes: ['Emails', 'IA', 'CRM'], status: 'Tri automatique actif' },
  },
  en: {
    agents: { text: 'AI · text', visual: 'AI · visuals', data: 'AI · data', voice: 'AI · voice & flows' },
    promptLabel: 'One sentence is enough',
    tiles: LAYOUT.map((t, i) => ({ ...t, prompt: PROMPTS.en[i] })),
    poster: { title: 'AI Workshop', meta: 'Tuesday · 9am · Estérel room' },
    email: { to: 'Claire Martin', subject: 'Our proposal of the 12th: shall we go ahead?', lines: ['Hello Claire,', 'I’m following up on our proposal.', 'A 15-minute call on Thursday?'] },
    chart: { title: 'Sales by quarter', labels: ['Q1', 'Q2', 'Q3', 'Q4'] },
    slide: { title: 'Training plan', steps: ['Discover the tools', 'Practise on your cases', 'Roll out as a team'] },
    voice: { label: 'Voice-over · EN · 0:20' },
    sheet: { formula: '=AI("sort by department")', rows: [['Training quote', 'Sales'], ['March invoice', 'Accounts'], ['Wi-Fi access', 'Support'], ['June leave', 'HR']] },
    variants: { label: '4 variants' },
    flow: { nodes: ['Emails', 'AI', 'CRM'], status: 'Auto-sorting on' },
  },
};

export const BOARD = { w: 940, h: 720 };
export const AGENT_HUE: Record<AgentId, number> = { text: 256, visual: 330, data: 168, voice: 26 };
