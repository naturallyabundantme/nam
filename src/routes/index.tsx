import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowDown,
  Flame,
  HeartHandshake,
  Leaf,
  Sparkles,
  Heart,
  Briefcase,
  Compass,
  Star,
  Menu,
  X,
} from "lucide-react";

import { AuditQuiz } from "@/components/audit/audit-quiz";

const HERO_IMAGE =
  "https://vibe.filesafe.space/1794181158723949434/assets/6a969a7c-bbae-48c7-bc42-559f1b325514.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Naturally Abundant Me — Free Relationship Audit" },
      {
        name: "description",
        content:
          "Take the free relationship audit. See where you're held back — with yourself, in intimate & close relationships, or at work — and get the right next step for you.",
      },
      {
        property: "og:title",
        content: "Naturally Abundant Me — Free Relationship Audit",
      },
      {
        property: "og:description",
        content:
          "A free relationship audit that reveals where you're stuck — with self, intimacy, or work — and routes you to the right next step.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <HowItWorks />
      <AuditSection />
      <Offers />
      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="on-dark sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-petal text-primary-foreground shadow-glow">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-foreground sm:text-lg">
            Naturally Abundant Me
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/sprint"
            className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow sm:inline-flex"
          >
            <Flame className="h-3.5 w-3.5" />
            6-Week Sprint
          </Link>
          <Link
            to="/north-star"
            className="hidden items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40 sm:inline-flex"
          >
            <Star className="h-3.5 w-3.5 text-primary" />
            North Star Session
          </Link>
          <a
            href="#audit"
            className="hidden items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40 sm:inline-flex"
          >
            Take the audit
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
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
      {open && (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-md sm:hidden">
          <div className="mx-auto max-w-6xl space-y-2 px-5 py-4">
            <Link
              to="/sprint"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow"
            >
              <Flame className="h-4 w-4" />
              6-Week Sprint
            </Link>
            <Link
              to="/north-star"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40"
            >
              <Star className="h-4 w-4 text-primary" />
              North Star Session
            </Link>
            <a
              href="#audit"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40"
            >
              Take the audit
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="on-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-hero" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2 md:py-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Free · 8 questions · 2 minutes
          </div>
          <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl xl:text-6xl">
            Which relationship is{" "}
            <span className="bg-petal bg-clip-text text-transparent">holding you back?</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Take the free relationship audit. In two minutes you'll see whether it's your
            relationship with yourself, your intimate & close relationships, or the way you show up
            at work — and get the right next step for exactly where you are.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#audit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow"
            >
              Start the audit
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-base font-medium text-foreground backdrop-blur transition-colors hover:bg-blossom/40"
            >
              See how it works
            </a>
          </div>
          <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Compass className="h-4 w-4 text-primary" />
            No email needed to begin — just honest answers.
          </div>
        </div>
        <div className="relative">
          <div
            className="absolute -inset-4 rounded-[2rem] bg-blossom/40 blur-2xl"
            aria-hidden="true"
          />
          <img
            src={HERO_IMAGE}
            alt="Soft cherry blossom petals drifting through warm morning light"
            className="relative w-full rounded-3xl border border-border object-cover shadow-soft"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: Sparkles,
      title: "Answer 8 honest questions",
      desc: "No right answers. We map the real shape of where you're stuck.",
    },
    {
      icon: Leaf,
      title: "See your relationship domain",
      desc: "Self, intimate & close, or professional — and how much it's costing you.",
    },
    {
      icon: Compass,
      title: "Get your next step",
      desc: "A guided clarity session if it's real — or free self-paced pathways to start now.",
    },
  ];
  return (
    <section id="how-it-works" className="scroll-mt-20 border-y border-border/60 bg-blush/30">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">How it works</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Three steps from stuck to a clear way through
          </h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <span className="absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full bg-petal font-display text-sm font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blossom/50 text-primary">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuditSection() {
  return (
    <section id="audit" className="scroll-mt-20">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mb-10 text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            The relationship audit
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Let's find your edge
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Be honest. The more truthful you are, the more useful your result — and the clearer the
            path forward.
          </p>
        </div>
        <AuditQuiz />
      </div>
    </section>
  );
}

function Offers() {
  const offers = [
    {
      icon: HeartHandshake,
      tag: "For real pain",
      title: "Free Clarity Session",
      price: "Free · 30 minutes",
      desc: "If the audit shows something real that's costing you, book a focused 1:1 call. We'll look at the whole picture and map your way through it — together. You bring the honesty, we bring the map.",
      points: [
        "A real human who can see your blind spots",
        "A clear next step, not another to-do list",
        "Zero pressure, zero sales script",
      ],
      cta: "Book a session",
      href: "#audit",
      highlight: true,
    },
    {
      icon: Leaf,
      tag: "Start yourself",
      title: "Growth Portal — Free",
      price: "Free forever",
      desc: "If you'd rather move at your own pace, get free access to step-by-step, skill-based growth pathways — mindset, self-mastery, finding love, boundaries, confident communication. Walk it on your terms.",
      points: [
        "Pathways for self, intimate & work",
        "Bite-sized, skill-by-skill lessons",
        "Come back whenever you're ready for more",
      ],
      cta: "Get free access",
      href: "#audit",
      highlight: false,
    },
  ];
  return (
    <section id="offers" className="scroll-mt-20 border-t border-border/60 bg-blush/30">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">Your next step</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Two ways forward — both start free
          </h2>
          <p className="mt-3 text-muted-foreground">
            The audit routes you to the one that fits where you actually are.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {offers.map((o) => (
            <div
              key={o.title}
              className={
                o.highlight
                  ? "flex flex-col rounded-3xl border-2 border-primary bg-card p-7 shadow-glow"
                  : "flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft"
              }
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-petal text-primary-foreground shadow-soft">
                  <o.icon className="h-6 w-6" />
                </span>
                <span
                  className={
                    o.highlight
                      ? "rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground"
                      : "rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground"
                  }
                >
                  {o.tag}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">
                {o.title}
              </h3>
              <p className="text-sm font-medium text-primary">{o.price}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{o.desc}</p>
              <ul className="mt-5 space-y-2.5">
                {o.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-foreground">
                    <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-blossom/60 text-primary">
                      <Leaf className="h-3 w-3" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href={o.href}
                className={
                  o.highlight
                    ? "mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow"
                    : "mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40"
                }
              >
                {o.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const areas = [
    { icon: Leaf, label: "Self", desc: "Mindset, self-mastery, confidence" },
    { icon: Heart, label: "Intimate & close", desc: "Finding love, communication, boundaries" },
    { icon: Briefcase, label: "Professional", desc: "Presence, leadership, work boundaries" },
  ];
  return (
    <footer className="border-t border-border/60 bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-petal text-primary-foreground">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                Naturally Abundant Me
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/70">
              Growth pathways for the relationships that shape everything — starting with the one
              you have with yourself.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-background/60">
              We work across
            </p>
            <div className="mt-4 space-y-3">
              {areas.map((a) => (
                <div key={a.label} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-background/10 text-background/90">
                    <a.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-background">{a.label}</p>
                    <p className="text-xs text-background/60">{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-background/10 pt-6 text-xs text-background/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Growth Monster.</p>
          <p>Naturally Abundant Me is a service offered by Growth Monster.</p>
        </div>
      </div>
    </footer>
  );
}
