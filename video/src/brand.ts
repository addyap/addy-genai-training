import { loadFont } from "@remotion/fonts";
import { Easing, staticFile } from "remotion";

// Same self-hosted fonts and tokens as the site (src/index.css).
loadFont({ family: "Inter", url: staticFile("inter-latin-wght.woff2"), weight: "400 700" });
loadFont({ family: "Bricolage Grotesque", url: staticFile("bricolage-grotesque-latin-opsz-wght.woff2"), weight: "600 800" });

export const C = {
  navy: "#111731",
  navyDeep: "#0B1024",
  violet: "#553B9B",
  violetSoft: "#8B6FD6",
  lavender: "#CFC4FA",
  amber: "#F6A463",
  cream: "#FAF8F5",
  white: "#FFFFFF",
};

export const FONT = {
  display: '"Bricolage Grotesque", system-ui, sans-serif',
  body: "Inter, system-ui, sans-serif",
  mono: 'ui-monospace, "SF Mono", Menlo, monospace',
};

// docs/MOTION.md: things arrive already composed — no springs, no overshoot.
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_UI = Easing.bezier(0.25, 1, 0.5, 1);

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type Locale = "fr" | "en";

export const COPY = {
  fr: {
    locale: "fr" as Locale,
    kicker: "03 · IA générative · Antony Addy",
    prompt: "Prépare tout pour l'atelier IA de mardi.",
    promptLabel: "Une phrase suffit",
    chatPrompt: "Fais le compte rendu de la réunion de ce matin.",
    chatAnswer: ["3 décisions prises", "2 actions, chacune avec son responsable", "Prochain point : jeudi, 10 h"],
    head1: "De l'intention",
    head2: "à l'intelligence",
    skillsEyebrow: "Quatre compétences",
    skills: [
      { n: "01", title: "IA conversationnelle", sub: "Écrire, chercher, décider", tools: ["ChatGPT", "Claude", "Gemini", "Grok", "Perplexity"] },
      { n: "02", title: "Création visuelle", sub: "Images, vidéo, voix off", tools: ["Google Flow", "ElevenLabs", "Grok Imagine", "Canva"] },
      { n: "03", title: "Agents & automatisation", sub: "Les tâches répétitives, déléguées", tools: ["Agents IA", "Claude Code", "Workflows"] },
      { n: "04", title: "Bureautique augmentée", sub: "Documents et présentations", tools: ["Gemini Workspace", "Gamma", "Copilot"] },
    ],
    agentSteps: ["Lire les 14 pages du site", "Vérifier SEO et accessibilité", "Comparer FR / EN", "Rédiger le rapport"],
    proofEyebrow: "Conçu avec l'IA",
    proofTitle: "Je ne fais pas que l'enseigner.",
    proofSub: "Fluentory, ma suite d'outils pour apprendre l'anglais — et un agent d'audit de sites conçu avec Claude Code.",
    proof: ["Grammatica", "ListenUp", "SpeakUp AI", "ToeicPath", "CLOE Prep", "Anglais à distance"],
    responsibleEyebrow: "À chaque formation",
    responsible: ["RGPD", "AI Act", "Fiabilité"],
    responsibleSub: "Un usage efficace, et maîtrisé.",
    endRole: "Formateur Professionnel d'Adultes certifié · IA générative",
    endMeta: "Fréjus · Cannes · présentiel & distanciel · français ou anglais",
    endCta: "Formations sur devis",
    url: "ia.antonyaddy.com",
  },
  en: {
    locale: "en" as Locale,
    kicker: "03 · Generative AI · Antony Addy",
    prompt: "Get everything ready for Tuesday’s AI workshop.",
    promptLabel: "One sentence is enough",
    chatPrompt: "Write up this morning’s meeting.",
    chatAnswer: ["3 decisions made", "2 actions, each with an owner", "Next check-in: Thursday, 10am"],
    head1: "From intention",
    head2: "to intelligence",
    skillsEyebrow: "Four skills",
    skills: [
      { n: "01", title: "Conversational AI", sub: "Write, research, decide", tools: ["ChatGPT", "Claude", "Gemini", "Grok", "Perplexity"] },
      { n: "02", title: "Visual creation", sub: "Images, video, voice-over", tools: ["Google Flow", "ElevenLabs", "Grok Imagine", "Canva"] },
      { n: "03", title: "Agents & automation", sub: "Repetitive work, delegated", tools: ["AI agents", "Claude Code", "Workflows"] },
      { n: "04", title: "Augmented office suite", sub: "Documents and presentations", tools: ["Gemini Workspace", "Gamma", "Copilot"] },
    ],
    agentSteps: ["Read all 14 pages", "Check SEO and accessibility", "Compare FR / EN", "Write the report"],
    proofEyebrow: "Built with AI",
    proofTitle: "I don't just teach it.",
    proofSub: "Fluentory, my suite of English-learning tools — and a website-audit agent built with Claude Code.",
    proof: ["Grammatica", "ListenUp", "SpeakUp AI", "ToeicPath", "CLOE Prep", "Anglais à distance"],
    responsibleEyebrow: "In every course",
    responsible: ["GDPR", "AI Act", "Reliability"],
    responsibleSub: "Efficient use — under control.",
    endRole: "Certified adult-education trainer · Generative AI",
    endMeta: "Fréjus · Cannes · on-site & remote · French or English",
    endCta: "Tailored quote on request",
    url: "ia.antonyaddy.com",
  },
} satisfies Record<Locale, unknown>;

export type Copy = (typeof COPY)["fr"];
