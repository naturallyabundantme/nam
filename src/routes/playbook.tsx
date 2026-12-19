import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Flame,
  Leaf,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  X,
} from "lucide-react";

export const Route = createFileRoute("/playbook")({
  head: () => ({
    meta: [
      {
        title: "The 6-Week Sprint — The Full Offer on One Page",
      },
      {
        name: "description",
        content:
          "A plain, honest breakdown of the 6-Week Sprint: what's included, what it isn't, the six-week timeline, what the earn-it-back guarantee really requires, and the investment. Read it before you decide.",
      },
      {
        property: "og:title",
        content: "The 6-Week Sprint — The Full Offer on One Page",
      },
      {
        property: "og:description",
        content:
          "Everything the 6-Week Sprint is and isn't — the deliverables, the six weeks, the guarantee terms, and the price. No buried fine print.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OfferBreakdownPage,
});

const included = [
  {
    icon: Users,
    title: "6 live weekly group coaching calls",
    desc: "One focused call each week, live, with the cohort — not recordings you're meant to get around to.",
  },
  {
    icon: Target,
    title: "6 weekly implementation worksheets",
    desc: "One step-by-step worksheet per week that turns the call into actual reps in your life.",
  },
  {
    icon: Check,
    title: "A daily habit tracker",
    desc: "The small, repeatable action underneath every real change — and your proof that you did the work.",
  },
  {
    icon: Calendar,
    title: "A 1:1 Week-4 roadmap call",
    desc: "A private call at the peak of your momentum to lock the breakthrough and map exactly what comes next.",
  },
  {
    icon: ShieldCheck,
    title: "The earn-it-back guarantee",
    desc: "Do 100% of the work and you earn your full tuition back as credit toward what comes next.",
  },
];

const notIncluded = [
  {
    title: "Not a course you buy and forget",
    desc: "This only works if you show up. Buy it and ignore it and nothing changes — that's the whole point of skin in the game.",
  },
  {
    title: "Not therapy or medical treatment",
    desc: "The Sprint is coaching for skill and momentum. It is not a substitute for therapy, diagnosis, or mental health care.",
  },
  {
    title: "Not a promise about how you'll feel",
    desc: "Life coaching outcomes are subjective and depend on your execution. We guarantee the process and the work — not a feeling.",
  },
  {
    title: "Not unlimited 1:1 access",
    desc: "The Sprint is a group intensive with one private roadmap call. Open-ended 1:1 is the Amplify 90-Day Mastermind that comes after.",
  },
  {
    title: "Not a quick fix or done-for-you service",
    desc: "We give you the system, the order, and the accountability. You do the reps. Nobody can do the work of becoming for you.",
  },
];

const weeks = [
  {
    n: "01",
    title: "See the whole picture",
    desc: "We map where you actually are — not where you think you should be — and name the one milestone that matters most for the next six weeks.",
  },
  {
    n: "02",
    title: "Pick the one skill",
    desc: "Not ten habits. One skill, in the order that actually works. You leave week two knowing exactly what you're practicing and why.",
  },
  {
    n: "03",
    title: "Build the daily reps",
    desc: "We install the daily tracker and the triggers that make the new skill your default — the small, repeatable work underneath every real change.",
  },
  {
    n: "04",
    title: "The breakthrough",
    desc: "This is where momentum peaks. We hold your 1:1 roadmap call, lock in your win, and map exactly what comes next.",
  },
  {
    n: "05",
    title: "Hold it through the hard day",
    desc: "The fallback plan that means a bad day never costs you the streak. You learn to regulate the emotion without it running the show.",
  },
  {
    n: "06",
    title: "Make it stick — and earn it back",
    desc: "Prove the milestone and earn your full tuition back as credit toward what comes next. You leave with a skill that's yours for life.",
  },
];

const commitments = [
  {
    rule: "100% live attendance",
    detail:
      "Attend all six weekly calls live, on time, with your camera on for the full duration of each call.",
  },
  {
    rule: "All six weekly worksheets",
    detail:
      "Submit every weekly implementation worksheet by Sunday at 11:59 PM (your local time) each week.",
  },
  {
    rule: "Daily tracker, 38 of 42 days",
    detail:
      "Log your agreed daily non-negotiables in the program tracker for at least 38 of the 42 program days.",
  },
  {
    rule: "The Week-4 roadmap call",
    detail: "Book and attend your mandatory 1:1 Week-4 roadmap check-in call.",
  },
  {
    rule: "Final workbook & exit review",
    detail:
      "Within 48 hours of the final call, submit your completed final workbook and a written refund request, then do a 15-minute exit feedback call.",
  },
];

function OfferBreakdownPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <WhatItIs />
        <WhatsNot />
        <Timeline />
        <Guarantee />
        <Investment />
        <WhoItsFor />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="on-dark sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-5 py-4 sm:gap-3 sm:px-8">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-petal text-primary-foreground shadow-glow">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-foreground sm:text-lg">
            Naturally Abundant Me
          </span>
        </div>
        <div className="flex flex-none items-center gap-2">
          <Link
            to="/sprint"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow"
          >
            <Flame className="h-4 w-4" />
            Start the sprint
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="on-dark relative overflow-hidden border-b border-border/60">
      <div className="absolute inset-0 bg-hero" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
          <Target className="h-3.5 w-3.5 text-primary" />
          The 6-Week Sprint · the full picture
        </div>
        <h1 className="mx-auto mt-6 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Everything the Sprint is —{" "}
          <span className="bg-petal bg-clip-text text-transparent">and everything it isn't.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Before you put skin in the game, you should know exactly what you're signing up for.
          Here's the whole offer on one page: what's included, what it costs in time and money, what
          the guarantee really requires, and what it won't do for you. No fine print buried at the
          bottom.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/sprint"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow"
          >
            <Flame className="h-4 w-4" />
            Claim your spot
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#guarantee"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-base font-medium text-foreground backdrop-blur transition-colors hover:bg-blossom/40"
          >
            <ShieldCheck className="h-4 w-4 text-primary" />
            How the guarantee works
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What it is + What's included                                        */
/* ------------------------------------------------------------------ */

function WhatItIs() {
  return (
    <section className="border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">What it is</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            One area that's stuck. One skill that moves it. Six focused weeks.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            The Sprint is a 6-week intensive that takes the part of your life that's loudest right
            now and builds the single skill that moves it — one milestone, one daily practice, and
            six weeks of live coaching with skin in the game.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <p className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-foreground">
            <Check className="h-4 w-4 text-primary" />
            What's included
          </p>
          <ul className="grid gap-4 sm:grid-cols-2">
            {included.map((item) => (
              <li
                key={item.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-petal text-primary-foreground shadow-soft">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What it isn't                                                       */
/* ------------------------------------------------------------------ */

function WhatsNot() {
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">What it isn't</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Honest about what this won't do for you
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            The Sprint works because it's honest about what it is. Here's what it isn't — so you can
            decide if it's right for you before you spend a dollar.
          </p>
        </div>

        <ul className="mx-auto mt-12 max-w-3xl space-y-4">
          {notIncluded.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full border border-destructive/30 bg-destructive/10 text-destructive">
                <X className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-foreground">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* The six weeks                                                       */
/* ------------------------------------------------------------------ */

function Timeline() {
  return (
    <section className="border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            Inside the sprint
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Six weeks, one step at a time
          </h2>
          <p className="mt-3 text-muted-foreground">
            Each week is one focused step in the order that actually works — so you always know what
            the next one is.
          </p>
        </div>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {weeks.map((w) => (
            <li
              key={w.n}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-petal font-display text-sm font-semibold text-primary-foreground shadow-soft">
                {w.n}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{w.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{w.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* The guarantee                                                       */
/* ------------------------------------------------------------------ */

function Guarantee() {
  return (
    <section id="guarantee" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            The earn-it-back guarantee
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            What you commit to — and what you earn
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Your deposit isn't a fee — it's an investment in showing up. The guarantee ties your
            reward to measurable execution, not a feeling. Do all five of these and you earn your
            full tuition back as credit toward what comes next — so these six weeks cost you
            nothing. Miss one, and the deposit funds the cohort. The only way to lose is not doing
            the work.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* Your commitments */}
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <div className="border-b border-border/60 bg-blush/40 px-6 py-4 sm:px-8">
              <p className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                <Target className="h-4 w-4 text-primary" />
                Your commitments · all five required
              </p>
            </div>
            <ol className="divide-y divide-border/60">
              {commitments.map((c, i) => (
                <li key={c.rule} className="flex items-start gap-4 px-6 py-5 sm:px-8">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-xl bg-petal font-display text-sm font-semibold text-primary-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-foreground">{c.rule}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* What you earn */}
          <div className="overflow-hidden rounded-3xl border border-primary/30 bg-card shadow-glow">
            <div className="bg-petal px-6 py-8 text-primary-foreground sm:px-8 sm:py-10">
              <ShieldCheck className="h-8 w-8" />
              <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight">
                What you earn
              </h3>
              <p className="mt-3 text-base leading-relaxed text-primary-foreground/85">
                Meet all five commitments and you earn your full tuition back — applied as 100%
                credit toward the program that comes next. These six weeks end up costing you
                nothing.
              </p>
              <ul className="mt-6 space-y-2.5">
                <li className="flex items-start gap-2.5 text-sm font-medium">
                  <Check className="mt-0.5 h-4 w-4 flex-none" />
                  Your full deposit returned as tuition credit
                </li>
                <li className="flex items-start gap-2.5 text-sm font-medium">
                  <Check className="mt-0.5 h-4 w-4 flex-none" />A skill that's yours for life, not
                  another to-do list
                </li>
                <li className="flex items-start gap-2.5 text-sm font-medium">
                  <Check className="mt-0.5 h-4 w-4 flex-none" />
                  Momentum that carries straight into what's next
                </li>
              </ul>
            </div>
            <div className="px-6 py-5 sm:px-8">
              <p className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
                <Clock className="mt-0.5 h-3.5 w-3.5 flex-none text-muted-foreground" />
                Miss any single requirement and eligibility is voided — but your access to the
                remaining sessions and materials for the 6-week term continues. Approved credits are
                processed within 7–10 business days of the completed exit review.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* The investment                                                      */
/* ------------------------------------------------------------------ */

function Investment() {
  const options = [
    {
      tag: "Pay in full",
      price: "$1,500",
      note: "One-time deposit · most action-takers choose this",
      featured: true,
    },
    {
      tag: "Two payments",
      price: "$850 × 2",
      note: "Split the deposit across two payments",
      featured: false,
    },
  ];
  return (
    <section className="border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">The investment</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Skin in the game, two ways to pay
          </h2>
          <p className="mt-3 text-muted-foreground">
            The deposit is what turns “I should” into “I'm doing it.” Pay it once and focus on the
            work — or split it across two payments.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
          {options.map((o) => (
            <div
              key={o.tag}
              className={
                o.featured
                  ? "flex flex-col rounded-3xl border border-primary bg-card p-7 shadow-glow"
                  : "flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft"
              }
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {o.tag}
              </p>
              <p className="mt-3 font-display text-3xl font-semibold text-foreground">{o.price}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.note}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-primary/20 bg-card p-6 shadow-soft">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-petal text-primary-foreground shadow-soft">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-base font-semibold text-foreground">
                Optional · the VIP Accelerator
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Add two private 1:1 deep-dive breakthrough sessions on top of the group Sprint for
                $497 — available as a one-time add-on at checkout.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Who it's for                                                        */
/* ------------------------------------------------------------------ */

function WhoItsFor() {
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            Is it right for you?
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Built for people who'll do the work
          </h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-primary/30 bg-blush/40 p-6 shadow-soft">
            <p className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
              <Check className="h-4 w-4 text-primary" />
              It's for you if
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-primary" />
                You know something needs to change and you're ready to show up
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-primary" />
                You're tired of trying to fix everything at once
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-primary" />
                You want one clear next step — and you'll take it
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <p className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
              <X className="h-4 w-4 text-destructive" />
              It's not for you if
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-3.5 w-3.5 flex-none text-destructive" />
                You want someone to do the work for you
              </li>
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-3.5 w-3.5 flex-none text-destructive" />
                You're looking for therapy or a clinical treatment
              </li>
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-3.5 w-3.5 flex-none text-destructive" />
                You won't show up to the calls or run the tracker
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Final CTA                                                           */
/* ------------------------------------------------------------------ */

function FinalCta() {
  return (
    <section className="border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <Sparkles className="mx-auto h-8 w-8 text-primary" />
        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          One skill. Six weeks. A different life on the other side.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          You don't need to do everything. You need to do the next thing — and then the one after
          that. The Sprint is how that starts.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/sprint"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow"
          >
            <Flame className="h-4 w-4" />
            Claim your spot
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/north-star"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-base font-medium text-foreground backdrop-blur transition-colors hover:bg-blossom/40"
          >
            Not sure? Try a free session first
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="border-t border-border/60 bg-foreground text-background">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-petal text-primary-foreground">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Naturally Abundant Me
          </span>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link to="/" className="text-background/80 transition-colors hover:text-background">
            Relationship audit
          </Link>
          <Link
            to="/north-star"
            className="text-background/80 transition-colors hover:text-background"
          >
            North Star Session
          </Link>
          <Link
            to="/growth-portal"
            className="text-background/80 transition-colors hover:text-background"
          >
            Free Growth Portal
          </Link>
          <Link to="/sprint" className="text-background/80 transition-colors hover:text-background">
            6-Week Sprint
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
