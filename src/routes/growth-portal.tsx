import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Check,
  Copy,
  Heart,
  HeartHandshake,
  Leaf,
  Loader2,
  Menu,
  Sparkles,
  Star,
  Target,
  X,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/growth-portal")({
  head: () => ({
    meta: [
      { title: "Free Growth Portal — 3 Skill-Based Growth Pathways" },
      {
        name: "description",
        content:
          "Free access to step-by-step, skill-based growth pathways — Mindset, Self-Mastery, and Intimate Relationships. Walk each one at your own pace, skill by skill, to the goal.",
      },
      {
        property: "og:title",
        content: "Free Growth Portal — 3 Skill-Based Growth Pathways",
      },
      {
        property: "og:description",
        content:
          "Three free, step-by-step growth pathways: Mindset, Self-Mastery, and Intimate Relationships. Each one takes you skill by skill to the goal — at your own pace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GrowthPortalPage,
});

// Growth Portal community invite — same redirect the audit routes to, with
// UTM tracking appended so the portal/CRM attributes the visit to this page.
const PORTAL_INVITE_URL =
  "https://portal.mygrowthmonster.com/communities/groups/naturally-abundant-me/home?invite=6afaa7149377883961956457";

function buildPortalUrl() {
  const params = new URLSearchParams({
    utm_source: "growth-portal-landing",
    utm_medium: "sales-page",
    utm_campaign: "naturally-abundant-me",
    utm_content: "free-portal-access",
  });
  return `${PORTAL_INVITE_URL}&${params.toString()}`;
}

function openGrowthPortal() {
  window.location.href = buildPortalUrl();
}

async function copyPortalLink() {
  const url = buildPortalUrl();
  try {
    await navigator.clipboard.writeText(url);
    toast.success("Invite link copied!", {
      description: "Paste it in a new tab to enter the Growth Portal.",
    });
  } catch {
    toast.error("Couldn't copy automatically", {
      description: "Open the link below and bookmark it.",
    });
  }
}

type PathwayId = "mindset" | "self-mastery" | "intimate";

interface Pathway {
  id: PathwayId;
  icon: typeof Leaf;
  tagline: string;
  title: string;
  goal: string;
  promise: string;
  steps: { title: string; desc: string }[];
}

const PATHWAYS: Pathway[] = [
  {
    id: "mindset",
    icon: Brain,
    tagline: "Pathway 01",
    title: "Mindset",
    goal: "Rewrite the running story you tell yourself.",
    promise:
      "The way you talk to yourself all day is the script you're living by. This pathway walks you skill by skill from noticing it to rewriting it — so the voice in your head finally takes your side.",
    steps: [
      {
        title: "See the script",
        desc: "Catch the loops in real time — the ones you've stopped hearing.",
      },
      {
        title: "Name the cost",
        desc: "Get honest about what the old story has been keeping from you.",
      },
      {
        title: "Reframe the belief",
        desc: "Trade the fixed lines for ones that stretch without breaking.",
      },
      {
        title: "Practice the new voice",
        desc: "Daily reps that make the kinder story your default.",
      },
      {
        title: "Make it stick",
        desc: "Build the triggers that keep you in the new story for good.",
      },
    ],
  },
  {
    id: "self-mastery",
    icon: Target,
    tagline: "Pathway 02",
    title: "Self-Mastery",
    goal: "Build the daily rituals that change you.",
    promise:
      "Mastery isn't about willpower — it's about the small, repeatable skills underneath it. This pathway takes you step by step from shaky foundations to a steady daily practice you can actually keep.",
    steps: [
      {
        title: "Find your baseline",
        desc: "See where you actually are — not where you think you should be.",
      },
      {
        title: "Pick the one ritual",
        desc: "Choose the single keystone habit that moves everything.",
      },
      {
        title: "Regulate the emotion",
        desc: "Feel it fully without it running the show or running you off.",
      },
      {
        title: "Stand on your own side",
        desc: "Build the self-trust that turns discipline into devotion.",
      },
      {
        title: "Keep it through the hard days",
        desc: "The fallback plan that means a bad day never costs you the streak.",
      },
    ],
  },
  {
    id: "intimate",
    icon: Heart,
    tagline: "Pathway 03",
    title: "Intimate Relationships",
    goal: "Become the person your person is looking for.",
    promise:
      "The relationship you want shows up at the level you can hold. This pathway walks you skill by skill from your relationship with yourself to the way you let someone close — and keep yourself while you do.",
    steps: [
      {
        title: "Start with you",
        desc: "The kind of love you can offer starts with the one you give yourself.",
      },
      {
        title: "Say the hard thing, kindly",
        desc: "Communication skills that land without the retraction or the sting.",
      },
      {
        title: "Hold your line",
        desc: "Boundaries that keep you close instead of cutting you off.",
      },
      {
        title: "Let them in",
        desc: "Practice letting someone see you without shrinking or performing.",
      },
      {
        title: "Grow it together",
        desc: "The rituals that turn a spark into something that keeps growing.",
      },
    ],
  },
];

function GrowthPortalPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Pathways />
        <Promise />
        <Access />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="on-dark sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-5 py-4 sm:gap-3 sm:px-8">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-petal text-primary-foreground shadow-glow">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-foreground sm:text-lg">
            Naturally Abundant Me
          </span>
        </div>
        <div className="flex flex-none items-center gap-2">
          <a
            href="#access"
            className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow sm:inline-flex"
          >
            <Sparkles className="h-4 w-4" />
            Get free access
          </a>
          <Link
            to="/"
            className="hidden items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40 sm:inline-flex"
          >
            <ArrowLeft className="h-4 w-4" />
            to audit
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/70 text-foreground transition-colors hover:bg-blossom/40 sm:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-md sm:hidden">
          <div className="mx-auto max-w-6xl space-y-2 px-5 py-4">
            <a
              href="#access"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow"
            >
              <Sparkles className="h-4 w-4" />
              Get free access
            </a>
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40"
            >
              <ArrowLeft className="h-4 w-4" />
              to audit
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section className="on-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-hero" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
          <Leaf className="h-3.5 w-3.5 text-primary" />
          Free forever · Walk it at your own pace
        </div>
        <h1 className="mx-auto mt-6 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Three free pathways.{" "}
          <span className="bg-petal bg-clip-text text-transparent">
            Skill by skill, step by step
          </span>{" "}
          to the life you keep reaching for.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          The Growth Portal is a free library of step-by-step, skill-based growth pathways —
          Mindset, Self-Mastery, and Intimate Relationships. Each one walks you from where you are
          to the goal you set, one clear skill at a time. No card, no catch, no one breathing down
          your neck.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#access"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow"
          >
            <Sparkles className="h-4 w-4" />
            Get free access
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            to="/north-star"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-base font-medium text-foreground backdrop-blur transition-colors hover:bg-blossom/40"
          >
            <Star className="h-4 w-4 text-primary" />
            Prefer a guided session?
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {PATHWAYS.map((p) => (
            <span key={p.id} className="flex items-center gap-2">
              <p.icon className="h-4 w-4 text-rose" />
              {p.title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pathways() {
  const [active, setActive] = useState<PathwayId>("mindset");
  const pathway = PATHWAYS.find((p) => p.id === active)!;

  return (
    <section id="pathways" className="scroll-mt-20 border-y border-border/60 bg-blush/30">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            The three pathways
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Pick one. Walk it to the end.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Each pathway is a sequence of real skills, in order. You don't have to do all three —
            you just have to start.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {PATHWAYS.map((p) => {
            const Icon = p.icon;
            const isActive = p.id === active;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActive(p.id)}
                aria-pressed={isActive}
                className={
                  isActive
                    ? "inline-flex items-center gap-2 rounded-full border-2 border-primary bg-card px-5 py-2.5 text-sm font-semibold text-foreground shadow-soft"
                    : "inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-rose/60 hover:text-foreground"
                }
              >
                <Icon className={isActive ? "h-4 w-4 text-primary" : "h-4 w-4"} />
                {p.title}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-12 max-w-4xl">
          <PathwayDetail pathway={pathway} />
        </div>
      </div>
    </section>
  );
}

function PathwayDetail({ pathway }: { pathway: Pathway }) {
  const Icon = pathway.icon;
  return (
    <div
      key={pathway.id}
      className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft animate-in fade-in slide-in-from-bottom-3 duration-500"
    >
      <div className="bg-petal px-6 py-9 text-primary-foreground sm:px-10 md:py-12">
        <div className="flex items-center gap-3 text-sm font-medium text-primary-foreground/80">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/15">
            <Icon className="h-5 w-5" />
          </span>
          {pathway.tagline} · {pathway.title}
        </div>
        <h3 className="mt-5 max-w-2xl font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-4xl">
          {pathway.goal}
        </h3>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
          {pathway.promise}
        </p>
      </div>

      <div className="px-6 py-9 sm:px-10 md:py-12">
        <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          The steps
        </p>
        <p className="mt-1 text-foreground">
          {pathway.steps.length} skills, in the order that actually works:
        </p>

        <ol className="mt-7 space-y-3">
          {pathway.steps.map((step, i) => (
            <li
              key={step.title}
              className="flex items-start gap-4 rounded-2xl border border-border bg-blush/40 p-4 sm:p-5"
            >
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-primary font-display text-sm font-semibold text-primary-foreground shadow-soft">
                {i + 1}
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-foreground">{step.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <a
          href="#access"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow"
        >
          <Sparkles className="h-4 w-4" />
          Start the {pathway.title} pathway — free
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

function Promise() {
  const points = [
    {
      icon: Leaf,
      title: "Step by step, never all at once",
      desc: "Every pathway is broken into real skills, in order — so you always know what the next one is.",
    },
    {
      icon: Sparkles,
      title: "Skill-based, not vibes-based",
      desc: "These are things you can practice and get better at. No manifesting, no journaling-for-its-own-sake.",
    },
    {
      icon: HeartHandshake,
      title: "Yours to walk",
      desc: "Free forever, no card, no countdown timer. Come back whenever you're ready for the next skill.",
    },
  ];
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">Why this works</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Growth that doesn't burn you out
          </h2>
          <p className="mt-3 text-muted-foreground">
            Most people stall because they try to fix everything at once. The portal gives you one
            pathway, one skill, one step — and lets the rest follow.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blossom/50 text-primary">
                <p.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Access() {
  const [redirecting, setRedirecting] = useState(false);
  return (
    <section id="access" className="scroll-mt-20">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <div className="on-dark relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft sm:p-12">
          <div className="absolute inset-0 bg-hero opacity-60" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-petal text-primary-foreground shadow-glow">
              <Leaf className="h-7 w-7" />
            </span>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Enter the Growth Portal now
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Free, forever. Three pathways, step-by-step skills, and the whole library of growth
              resources — yours the moment you walk in. Tap below and we'll take you straight there.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => {
                  setRedirecting(true);
                  openGrowthPortal();
                }}
                disabled={redirecting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow disabled:opacity-80"
              >
                {redirecting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Opening your portal…
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Get free access now
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
            <button
              type="button"
              onClick={copyPortalLink}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy direct-join link
            </button>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-primary" />
                No card required
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-primary" />
                Free forever
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-primary" />
                Cancel any time — it's yours
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-petal text-primary-foreground">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Naturally Abundant Me
          </span>
        </div>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-background/70">
          Growth pathways for the relationships that shape everything — starting with the one you
          have with yourself.
        </p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link to="/sprint" className="text-background/80 transition-colors hover:text-background">
            6-Week Sprint
          </Link>
          <Link
            to="/north-star"
            className="text-background/80 transition-colors hover:text-background"
          >
            North Star Session
          </Link>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-background/10 pt-6 text-xs text-background/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Growth Monster.</p>
          <p>Naturally Abundant Me is a service offered by Growth Monster.</p>
        </div>
      </div>
    </footer>
  );
}
