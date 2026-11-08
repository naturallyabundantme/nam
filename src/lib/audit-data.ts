// Audit model for the Naturally Abundant Me relationship audit.
//
// Pure, client-safe data + scoring. No imports of server-only code.
// The component layer imports from here and renders the quiz + results.

export type Domain = "self" | "intimate" | "professional";

export interface DomainMeta {
  id: Domain;
  label: string;
  blurb: string;
  pathways: { title: string; desc: string }[];
}

export const DOMAINS: Record<Domain, DomainMeta> = {
  self: {
    id: "self",
    label: "Your relationship with yourself",
    blurb: "The inner voice, self-trust, and the way you talk to yourself when no one's listening.",
    pathways: [
      { title: "Mindset", desc: "Rewrite the running story you tell yourself." },
      { title: "Self Mastery", desc: "Build the daily rituals that change you." },
      { title: "Emotional Regulation", desc: "Feel it fully without it running the show." },
      { title: "Confidence", desc: "Stand on your own side, out loud." },
    ],
  },
  intimate: {
    id: "intimate",
    label: "Intimate & close relationships",
    blurb: "Romance, deep friendships, and the patterns that show up when you let someone close.",
    pathways: [
      { title: "Finding Love", desc: "Becoming the person your person is looking for." },
      { title: "Connection & Communication", desc: "Say the hard thing, kindly." },
      { title: "Boundaries", desc: "Love without losing yourself." },
    ],
  },
  professional: {
    id: "professional",
    label: "Work & professional relationships",
    blurb: "The way you show up with colleagues, clients, and authority — and where it costs you.",
    pathways: [
      { title: "Confident Communication", desc: "Be heard without overexplaining." },
      { title: "Boundaries at Work", desc: "Protect your time, energy, and worth." },
      { title: "Leadership Presence", desc: "Lead like you already belong." },
    ],
  },
};

// ---------------------------------------------------------------------------
// Question model
// ---------------------------------------------------------------------------

export interface AuditOption {
  id: string;
  label: string;
  /** pain contribution (higher = more held back) */
  pain: number;
  /** readiness for *guided* help (higher = more open to being guided) */
  guided: number;
  /** do-it-yourself preference (higher = "I want to work through it myself") */
  diy: number;
  /** optional domain signal */
  domain?: Domain;
}

export interface AuditQuestion {
  id: string;
  prompt: string;
  helper?: string;
  options: AuditOption[];
}

export const QUESTIONS: AuditQuestion[] = [
  {
    id: "area",
    prompt: "Right now, which relationship feels hardest?",
    helper: "There's no wrong answer — start where it's loudest.",
    options: [
      {
        id: "self",
        label: "The one with myself",
        pain: 0,
        guided: 0,
        diy: 0,
        domain: "self",
      },
      {
        id: "intimate",
        label: "An intimate partner or close friend",
        pain: 0,
        guided: 0,
        diy: 0,
        domain: "intimate",
      },
      {
        id: "professional",
        label: "Work or professional relationships",
        pain: 0,
        guided: 0,
        diy: 0,
        domain: "professional",
      },
      {
        id: "all",
        label: "Honestly? All of it.",
        pain: 6,
        guided: 1,
        diy: 0,
      },
      {
        id: "unsure",
        label: "I'm not sure — that's why I'm here.",
        pain: 3,
        guided: 0,
        diy: 1,
      },
    ],
  },
  {
    id: "frequency",
    prompt: "How often does this weigh on you?",
    options: [
      {
        id: "constant",
        label: "Constantly — it's always in the background",
        pain: 10,
        guided: 0,
        diy: 0,
      },
      { id: "most", label: "Most days", pain: 7, guided: 0, diy: 0 },
      { id: "weekly", label: "A few times a week", pain: 4, guided: 0, diy: 0 },
      { id: "rare", label: "Rarely — but when it hits, it hits", pain: 5, guided: 0, diy: 0 },
    ],
  },
  {
    id: "holding",
    prompt: "How much is this holding you back from the life you want?",
    options: [
      {
        id: "a-lot",
        label: "A lot — it's in the way of nearly everything",
        pain: 10,
        guided: 1,
        diy: 0,
      },
      { id: "some", label: "Quite a bit, in specific moments", pain: 7, guided: 1, diy: 0 },
      { id: "little", label: "A little — I mostly cope", pain: 4, guided: 0, diy: 1 },
      { id: "barely", label: "Barely — more of a nagging feeling", pain: 2, guided: 0, diy: 2 },
    ],
  },
  {
    id: "duration",
    prompt: "How long has this been going on?",
    options: [
      { id: "years", label: "Years — it's an old pattern", pain: 9, guided: 1, diy: 0 },
      { id: "months", label: "Several months", pain: 6, guided: 1, diy: 0 },
      { id: "weeks", label: "A few weeks", pain: 3, guided: 0, diy: 1 },
      { id: "just", label: "It just started", pain: 2, guided: 0, diy: 1 },
    ],
  },
  {
    id: "tried",
    prompt: "What have you already tried?",
    options: [
      { id: "nothing-stuck", label: "A lot — and nothing has stuck", pain: 9, guided: 2, diy: 0 },
      {
        id: "helped-little",
        label: "Some things; they helped a little",
        pain: 6,
        guided: 1,
        diy: 1,
      },
      {
        id: "avoided",
        label: "Not much — I've avoided dealing with it",
        pain: 6,
        guided: 0,
        diy: 1,
      },
      { id: "not-much", label: "Nothing yet", pain: 4, guided: 0, diy: 2 },
    ],
  },
  {
    id: "energy",
    prompt: "What feels truest for you right now?",
    helper: "This one shapes what we recommend.",
    options: [
      {
        id: "guided",
        label: "I'm ready to get real help and move through this",
        pain: 0,
        guided: 4,
        diy: 0,
      },
      {
        id: "diy",
        label: "I want to work through it myself, at my own pace",
        pain: 0,
        guided: 0,
        diy: 4,
      },
      {
        id: "still-figuring",
        label: "I'm still figuring out if it's a real problem",
        pain: 0,
        guided: 0,
        diy: 2,
      },
      {
        id: "understand-first",
        label: "I just want to understand it better first",
        pain: 0,
        guided: 0,
        diy: 3,
      },
    ],
  },
  {
    id: "value",
    prompt: "If this were resolved, what would it give you most?",
    options: [
      { id: "peace", label: "Peace — a quieter mind", pain: 0, guided: 0, diy: 0, domain: "self" },
      {
        id: "love",
        label: "A real, loving relationship",
        pain: 0,
        guided: 0,
        diy: 0,
        domain: "intimate",
      },
      {
        id: "freedom",
        label: "Freedom — career momentum without the drag",
        pain: 0,
        guided: 0,
        diy: 0,
        domain: "professional",
      },
      { id: "self-back", label: "Myself back", pain: 0, guided: 0, diy: 0, domain: "self" },
    ],
  },
  {
    id: "commit",
    prompt: "How ready are you to invest in changing this?",
    options: [
      { id: "now", label: "Now — I'll make the time", pain: 0, guided: 3, diy: 0 },
      { id: "soon", label: "Soon, once I know it'll work", pain: 0, guided: 1, diy: 1 },
      { id: "free-first", label: "I'd start free and go from there", pain: 0, guided: 0, diy: 3 },
      { id: "not-yet", label: "Honestly, not yet", pain: 0, guided: 0, diy: 4 },
    ],
  },
];

// ---------------------------------------------------------------------------
// Scoring
// ---------------------------------------------------------------------------

export type OfferRoute = "clarity" | "portal";

export interface AuditResult {
  domain: Domain;
  painScore: number; // 0-100
  route: OfferRoute;
  headline: string;
  summary: string;
}

interface Answers {
  [questionId: string]: string;
}

function optionFor(questionId: string, optionId: string | undefined): AuditOption | undefined {
  if (!optionId) return undefined;
  const q = QUESTIONS.find((x) => x.id === questionId);
  return q?.options.find((o) => o.id === optionId);
}

/**
 * Resolve which domain the audit is about.
 * A direct pick on the first question wins. Otherwise fall back to the
 * domain implied by the "value" question, then default to "self".
 */
function resolveDomain(answers: Answers): Domain {
  const area = optionFor("area", answers["area"]);
  if (area?.domain) return area.domain;

  const value = optionFor("value", answers["value"]);
  if (value?.domain) return value.domain;

  return "self";
}

export function scoreAudit(answers: Answers): AuditResult {
  let pain = 0;
  let guided = 0;
  let diy = 0;

  for (const q of QUESTIONS) {
    const opt = optionFor(q.id, answers[q.id]);
    if (!opt) continue;
    pain += opt.pain;
    guided += opt.guided;
    diy += opt.diy;
  }

  // Normalize pain across the contributing questions (max pain ~ 55).
  const painScore = Math.min(100, Math.round((pain / 55) * 100));
  const domain = resolveDomain(answers);

  // Route decision:
  //  - Strong DIY preference OR low pain → free Growth Portal (self-paced).
  //  - Real pain (>= 55) AND openness to being guided → Clarity Session.
  const strongDiy = diy >= 5;
  const openToGuided = guided >= 3;
  const realPain = painScore >= 55;

  const route: OfferRoute = strongDiy || !realPain || !openToGuided ? "portal" : "clarity";

  const meta = DOMAINS[domain];

  if (route === "clarity") {
    return {
      domain,
      painScore,
      route,
      headline: `${meta.label} is asking to be seen.`,
      summary:
        "This is real, and it's costing you. You're ready for real help — not another article to skim. Let's get you in a room with someone who can actually move this with you.",
    };
  }

  return {
    domain,
    painScore,
    route,
    headline: `Start where it's loudest: ${meta.label.toLowerCase()}.`,
    summary:
      "You're not in crisis — you're in motion. The free Growth Portal meets you there: step-by-step, skill-by-skill pathways you can walk at your own pace. Come back to a guided session whenever you're ready.",
  };
}

export const MAX_PAIN = 100;
