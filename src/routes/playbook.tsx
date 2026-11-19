import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BadgeCheck,
  Clipboard,
  FileText,
  Leaf,
  MessageSquare,
  Mic,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/playbook")({
  head: () => ({
    meta: [
      {
        title: "Closer's Playbook — 6-Week Sprint (internal)",
      },
      {
        name: "description",
        content:
          "Internal sales playbook for the 6-Week Sprint: the closer's call script and the formal Credit-Back guarantee terms. For Growth Monster closers only.",
      },
      {
        name: "robots",
        content: "noindex,nofollow",
      },
      {
        property: "og:title",
        content: "Closer's Playbook — 6-Week Sprint (internal)",
      },
      {
        property: "og:description",
        content:
          "Internal sales playbook for the 6-Week Sprint: the closer's call script and the formal Credit-Back guarantee terms.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlaybookPage,
});

const callScript: { phase: string; beats: string[] }[] = [
  {
    phase: "01 · Open & set the frame",
    beats: [
      "\u201cHey [name], thanks for jumping on. Before I pitch anything, I want to understand where you actually are right now. Tell me what made you book this call.\u201d",
      "Listen fully. Do not interrupt. Take notes. Let them feel heard — that is the whole product.",
      "\u201cSo if I'm hearing you right, the real problem isn't [surface pain] — it's that everything feels like too much at once and nothing ever quite gets finished. Did I get that right?\u201d",
    ],
  },
  {
    phase: "02 · Name the overwhelm",
    beats: [
      "\u201cYou weren't born knowing how to use your mind any more than your body — both take practice. Right now you've got a massive mental list of things you could or should be doing, and that list is the thing that's actually wearing you out.\u201d",
      "\u201cTrying to do everything at once is how nothing gets done. You don't need to do everything. You need to know what to do first — and then just keep doing the next thing.\u201d",
    ],
  },
  {
    phase: "03 · Introduce the Sprint",
    beats: [
      "\u201cThat's exactly what the 6-Week Sprint is for. It's not a course you buy and forget. It's six focused weeks, one clear transformation, and we pick the ONE skill that moves everything.\u201d",
      "\u201cHere's what makes it different: skin in the game. You put a deposit down upfront. That deposit isn't a fee — it's commitment. It's what turns 'I should' into 'I'm doing it.'\u201d",
    ],
  },
  {
    phase: "04 · The Credit-Back guarantee (the lever)",
    beats: [
      "\u201cNow — the guarantee. If you show up to 100% of the calls, complete all six weekly worksheets, and run the daily tracker every single day — you don't just get the breakthrough. We apply 100% of your tuition as credit straight toward enrollment in the core Mastermind. You essentially get these first six weeks completely free.\u201d",
      "If they ask for cash back: \u201cHere's why we do credit and not a cash refund: coaching outcomes are subjective, and a cash refund on a feeling invites the wrong outcome for both of us. Credit back keeps your money working for YOUR transformation — it goes straight into the program you'll want next anyway. About 80% of people who finish the Sprint take the credit over a refund every time, because they don't want to lose the momentum.\u201d",
      "Do not promise cash. The on-page offer says 'money back' as the hook; on the call, you land them on the credit and the rollover. The credit IS the offer.",
    ],
  },
  {
    phase: "05 · The Week-4 rollover (the real profit center)",
    beats: [
      "\u201cAt week four — right when you've just had your big breakthrough — we hold a 1:1 roadmap call. That's where we map your next 12 months together. If you decide to continue into the core Mastermind on that call, your full Sprint tuition rolls straight in as credit. No new acquisition cost for me, no new cost for you. You keep the momentum and the money.\u201d",
      "Do not hard-sell the rollover on the first call. Plant it. Let the Sprint earn it.",
    ],
  },
  {
    phase: "06 · The VIP Accelerator bump (point of sale)",
    beats: [
      "\u201cOne more thing, only available right now on this call: the VIP Accelerator. Two private 1:1 deep-dive breakthrough sessions with Josh, added on top of the group Sprint, for $497. It's the fast lane for the exact thing that matters most to you. Want to add it?\u201d",
      "If yes: bundle it into the same checkout. If no: no problem, move on. 20\u201330% take it and it can cover the entire ad spend by itself.",
    ],
  },
  {
    phase: "07 · Pay-in-full & close",
    beats: [
      "\u201cYou can pay in full or split it. Pay in full today and we waive [amount] — most people take that. Which works better for you?\u201d",
      "Get the card. Confirm the email. Tell them what happens next (onboarding email, first call time). Then stop talking. Silence closes.",
    ],
  },
  {
    phase: "08 · Objection handling",
    beats: [
      "Too expensive: \u201cCompared to what? The cost of staying stuck for another year is a lot more than six weeks.\u201d Then re-anchor on the credit-back lever.",
      "I need to think about it: \u201cTotally fair. Quick question — is it the money, or are you not sure the Sprint is right for you? Because if it's the money, the credit-back means your money stays yours. If it's fit, let's figure that out right now.\u201d",
      "I don't have time: \u201cThe Sprint is built for people who don't have time. Six weeks, one skill, the next step only. If you had more time you wouldn't be on this call.\u201d",
    ],
  },
];

const guaranteeTerms: { rule: string; detail: string }[] = [
  {
    rule: "Attend 100% of the weekly calls",
    detail:
      "All six weekly group calls, live or via the approved make-up replay within 24 hours. Missed calls without a make-up forfeit the credit.",
  },
  {
    rule: "Complete all six weekly implementation worksheets",
    detail:
      "Every weekly worksheet submitted by the stated deadline. Partial or late submissions do not count toward the guarantee.",
  },
  {
    rule: "Run the daily habit tracker every day",
    detail:
      "Six consecutive weeks, seven days each. The tracker is the proof of execution — no tracker, no credit.",
  },
  {
    rule: "Hit the milestone you set in week one",
    detail:
      "The milestone is co-defined in writing during week one and must be measurable. It is the one thing the credit is tied to.",
  },
];

function PlaybookPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-5 py-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-petal text-primary-foreground shadow-glow">
              <Leaf className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-foreground sm:text-lg">
                Closer's Playbook
              </p>
              <p className="text-xs text-muted-foreground">6-Week Sprint · internal</p>
            </div>
          </div>
          <Link
            to="/sprint"
            className="inline-flex flex-none items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40"
          >
            <ArrowLeft className="h-4 w-4" />
            to sprint
          </Link>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-border/60">
          <div className="absolute inset-0 bg-hero" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <BadgeCheck className="h-3.5 w-3.5 text-primary" />
              Internal · for Growth Monster closers
            </div>
            <h1 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              The 6-Week Sprint{" "}
              <span className="bg-petal bg-clip-text text-transparent">closer's playbook</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              The full sales-call script and the formal Credit-Back guarantee terms. The Sprint
              acquires the client at break-even; the Week-4 rollover and the VIP Accelerator bump
              are where the real profit lives. Land the credit, plant the rollover, take the bump.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Mic className="h-4 w-4 text-primary" />
                Call script
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Guarantee terms
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-primary" />
                Credit-back rationale
              </span>
            </div>
          </div>
        </section>

        <ScriptSection />
        <GuaranteeSection />
        <RationaleSection />
        <ClosingNote />
      </main>

      <footer className="border-t border-border/60 bg-foreground text-background">
        <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-petal text-primary-foreground">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Naturally Abundant Me
            </span>
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-background/10 pt-6 text-xs text-background/50 sm:flex-row sm:items-center">
            <p>&copy; {new Date().getFullYear()} Growth Monster.</p>
            <p>Naturally Abundant Me is a service offered by Growth Monster.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ScriptSection() {
  return (
    <section id="script" className="scroll-mt-20 border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-primary">
          <Mic className="h-4 w-4" />
          The call
        </div>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          The closer's script, phase by phase
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Read it as a flow, not a script to recite. The beats are the moves — your job is to make
          them land like a conversation. The credit-back guarantee is the lever; the rollover is the
          prize; the bump is found money.
        </p>

        <ol className="mt-10 space-y-5">
          {callScript.map((block) => (
            <li
              key={block.phase}
              className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
            >
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <MessageSquare className="h-4 w-4 text-primary" />
                {block.phase}
              </h3>
              <ul className="mt-4 space-y-3">
                {block.beats.map((beat, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
                  >
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-primary" />
                    <span>{beat}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function GuaranteeSection() {
  return (
    <section id="terms" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-primary">
          <FileText className="h-4 w-4" />
          Formal terms
        </div>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            The Credit-Back guarantee terms
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Clipboard className="h-3.5 w-3.5" />
            Read to the buyer at enrollment
          </span>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          The public Sprint page says \u201cearn your money back.\u201d On the call you land them on
          credit: the deposit returns as 100% tuition credit toward the core Mastermind, never as a
          cash payout. These are the exact terms a buyer must meet to qualify.
        </p>

        <div className="mt-8 overflow-hidden rounded-3xl border border-primary/30 bg-card shadow-soft">
          <div className="bg-petal px-6 py-4 text-primary-foreground sm:px-8">
            <p className="flex items-center gap-2 text-sm font-medium text-primary-foreground/85">
              <ShieldCheck className="h-4 w-4" />
              Qualifying conditions · all four required
            </p>
          </div>
          <ol className="divide-y divide-border/60">
            {guaranteeTerms.map((t, i) => (
              <li
                key={t.rule}
                className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-baseline sm:gap-5 sm:px-8"
              >
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-xl bg-petal font-display text-sm font-semibold text-primary-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-base font-semibold text-foreground">{t.rule}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <p className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
              <BadgeCheck className="h-4 w-4 text-primary" />
              If they qualify
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              100% of tuition is applied as credit toward enrollment in the core Mastermind, to be
              elected on the Week-4 roadmap call. The credit is non-transferable, non-refundable as
              cash, and expires if not elected within the stated window.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <p className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              If they don't qualify
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Missed calls, late or missing worksheets, or a broken tracker streak forfeit the
              credit. The deposit funds acquisition of the clients who do the work — which is what
              keeps the cohort honest and the math working.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function RationaleSection() {
  const reasons = [
    {
      title: "Binary vs. subjective verification",
      body: "A scale reads 20 lbs lighter — undeniable. \u201cGaining clarity\u201d is subjective, and a cash refund on a feeling invites refund fraud. Credit back rewards execution with zero exposure.",
    },
    {
      title: "Delivery economics & marginal cost",
      body: "A gym adds a challenger at near-zero cost. High-touch coaching time is real COGS. A cash payout after six weeks of delivery is an active loss. Credit keeps cash in the business to cover fulfillment and hold a >2:1 Cash ROAS.",
    },
    {
      title: "Ad & processor compliance",
      body: "Cold-traffic ads promising \u201cget your cash back\u201d flag high-CPM and chargeback risk on the merchant account. A \u201c100% tuition credit\u201d achieves the same psychology with zero compliance exposure.",
    },
  ];
  return (
    <section className="border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-primary">
          <Sparkles className="h-4 w-4" />
          Why credit, not cash
        </div>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          The credit-back rationale
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Same financial mechanism as Hormozi's front-end deposit model — liquidate CAC, then roll
          the deposit into a high-margin back-end offer — without the cash-refund liability that
          kills coaching margins and trips ad and payment processors.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-petal font-display text-sm font-semibold text-primary-foreground shadow-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-foreground">
                {r.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingNote() {
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Land the credit. Plant the rollover. Take the bump.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          The Sprint is the front-end hook that acquires the client at break-even. The rollover and
          the VIP Accelerator are the back-end profit. Close the credit, and the rest follows.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/sprint"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to the Sprint page
          </Link>
        </div>
      </div>
    </section>
  );
}
