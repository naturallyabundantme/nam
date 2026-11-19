import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BadgeCheck,
  Clipboard,
  FileText,
  Leaf,
  MessageSquare,
  Mic,
  Repeat,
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
          "Internal sales playbook for the 6-Week Sprint: the effort-based close, the Week-4 rollover script, and the formal Action-Based Money-Back Guarantee terms. For Growth Monster closers only.",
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
          "Internal sales playbook for the 6-Week Sprint: the effort-based close, the Week-4 rollover script, and the formal guarantee terms.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlaybookPage,
});

/* ------------------------------------------------------------------ */
/* 1. The Sales Call Pitch — the "Effort-Based" Close                  */
/* ------------------------------------------------------------------ */

const callScript: { phase: string; label: string; beats: string[] }[] = [
  {
    phase: "01",
    label: "The Transition — Removing Risk",
    beats: [
      "\u201cNow, [Name], I know what you might be thinking right now. You\u2019ve probably looked at coaching programs before, or maybe you\u2019ve even invested in something in the past that left you feeling stuck or wondering if it\u2019s actually going to work for you.\u201d",
      "\u201cHere\u2019s the truth: I can\u2019t promise how you\u2019re going to feel in 42 days, because your life is yours. What I can promise is that if you execute our exact system\u2014step-by-step\u2014for the next 6 weeks, it is virtually impossible not to get massive clarity and momentum.\u201d",
      "\u201cIn fact, I\u2019m so confident in our process that I\u2019m going to take 100% of the financial risk off your shoulders and put it on mine.\u201d",
    ],
  },
  {
    phase: "02",
    label: "The Guarantee Pitch",
    beats: [
      "\u201cWe call it our 100% Action-Taker Money-Back Guarantee. It\u2019s really simple: Join the 6-Week Sprint today for $1,500. Show up to the 6 weekly calls, submit your weekly implementation worksheets, and track your daily non-negotiables.\u201d",
      "\u201cIf at the end of the 6 weeks you have done 100% of the work we lay out for you\u2014and regardless of your outcome, you look me in the eye and tell me it wasn\u2019t worth every single penny\u2014I will refund 100% of your $1,500 back to your card. No hoops, no awkwardness.\u201d",
      "\u201cThe only way you lose is if you don\u2019t do the work. And if you\u2019re someone who isn\u2019t willing to do the work, honestly, I don\u2019t want your money anyway. Fair enough?\u201d",
    ],
  },
  {
    phase: "03",
    label: "The Close — Locking in Upfront Cash",
    beats: [
      "\u201cAwesome. Now, to lock in your spot and get your onboarding portal activated today, we have two options: it\u2019s $1,500 paid in full, or two payments of $850. Most action-takers do the $1,500 in full so it\u2019s handled and they can focus 100% on execution\u2014which one works better for you?\u201d",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 2. The Week-4 "Rollover" Script — the Profit Pivot                  */
/* ------------------------------------------------------------------ */

const rolloverScript: string[] = [
  "\u201cHey [Name], first off\u2014huge props. I\u2019m looking at your tracker right now and you haven\u2019t missed a single call or worksheet. You are officially on track to qualify for your full $1,500 cash refund at the end of Week 6.\u201d",
  "\u201cNow, because you\u2019ve proven you\u2019re an action-taker, I want to give you two options before we wrap up the sprint:\u201d",
  "Option 1: Finish strong these last two weeks, and if you decide we\u2019re done, we wire you your $1,500 back. Zero hard feelings.",
  "Option 2: You\u2019ve finally built real momentum, and the worst thing you could do right now is stop and fall back into old habits. If you want to lock in these results permanently inside our core Amplify 90-Day Mastermind, I will take that $1,500 you\u2019re eligible to get back and apply it as a 100% tuition credit toward the Mastermind\u2014AND I\u2019ll take an extra $500 off the regular tuition. That means your first 6 weeks were completely free.",
  "\u201cLooking at where you were 4 weeks ago versus today, do you feel like you\u2019re ready to go it alone in two weeks, or does rolling that credit into the 90-Day Mastermind make way more sense?\u201d",
];

/* ------------------------------------------------------------------ */
/* 3. Ironclad Terms & Conditions — the Client Agreement               */
/* ------------------------------------------------------------------ */

const guaranteeTerms: { rule: string; detail: string }[] = [
  {
    rule: "100% Live Session Attendance",
    detail:
      "Client must attend all six (6) scheduled weekly coaching sessions live, arriving within 5 minutes of the start time and remaining present with their camera turned on for the full duration of each call.",
  },
  {
    rule: "Weekly Implementation Submissions",
    detail:
      "Client must submit all six (6) weekly action worksheets/assignments inside the designated Project Management Portal no later than Sunday at 11:59 PM (Client\u2019s local time) each week.",
  },
  {
    rule: "Daily Execution Tracking",
    detail:
      "Client must log their agreed-upon daily non-negotiable action metrics inside the program tracker for a minimum of thirty-eight (38) out of the forty-two (42) program days.",
  },
  {
    rule: "Week-4 Progress & Roadmap Call",
    detail: "Client must book and attend their mandatory 1-on-1 Week-4 Roadmap Check-In call.",
  },
  {
    rule: "Formal Exit Review & Refund Request",
    detail:
      "Within forty-eight (48) hours of the final Week-6 coaching session, Client must submit a written refund request via email along with their completed final workbook and participate in a 15-minute exit feedback call.",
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
              The full effort-based close, the Week-4 rollover script, and the formal Action-Based
              Money-Back Guarantee terms. The Sprint acquires the client at break-even; the Week-4
              rollover into the Amplify 90-Day Mastermind is where the real profit lives.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Mic className="h-4 w-4 text-primary" />
                Sales-call pitch
              </span>
              <span className="flex items-center gap-1.5">
                <Repeat className="h-4 w-4 text-primary" />
                Week-4 rollover
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Guarantee terms
              </span>
            </div>
          </div>
        </section>

        <CallScriptSection />
        <RolloverSection />
        <GuaranteeSection />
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

/* ------------------------------------------------------------------ */
/* Section: The Sales Call Pitch                                       */
/* ------------------------------------------------------------------ */

function CallScriptSection() {
  return (
    <section id="script" className="scroll-mt-20 border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-primary">
          <Mic className="h-4 w-4" />
          The sales call
        </div>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          The "Effort-Based" Close
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Use this script at the end of your discovery/sales call, right after presenting the 6-Week
          Sprint deliverables, timeline, and the $1,500 investment. The guarantee removes the risk;
          the close locks in the cash.
        </p>

        <ol className="mt-10 space-y-5">
          {callScript.map((block) => (
            <li
              key={block.phase}
              className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
            >
              <h3 className="flex items-center gap-3 font-display text-lg font-semibold text-foreground">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-petal font-display text-sm font-semibold text-primary-foreground shadow-soft">
                  {block.phase}
                </span>
                <span className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-primary" />
                  {block.label}
                </span>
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

/* ------------------------------------------------------------------ */
/* Section: The Week-4 Rollover Script                                  */
/* ------------------------------------------------------------------ */

function RolloverSection() {
  return (
    <section id="rollover" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-primary">
          <Repeat className="h-4 w-4" />
          Week 4 · the profit pivot
        </div>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          The "Rollover" Script
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Hold this mandatory 15-minute 1-on-1 call in Week 4 with every client who is on track to
          qualify for the refund. This is where the front-end break-even offer becomes a back-end
          Mastermind enrollment at near-zero acquisition cost.
        </p>

        <div className="mt-8 overflow-hidden rounded-3xl border border-primary/30 bg-card shadow-soft">
          <div className="bg-petal px-6 py-4 text-primary-foreground sm:px-8">
            <p className="flex items-center gap-2 text-sm font-medium text-primary-foreground/85">
              <Repeat className="h-4 w-4" />
              Read verbatim · Week-4 roadmap call
            </p>
          </div>
          <ul className="divide-y divide-border/60">
            {rolloverScript.map((beat, i) => (
              <li
                key={i}
                className="flex items-start gap-3 px-6 py-5 text-sm leading-relaxed text-foreground/90 sm:px-8"
              >
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-primary" />
                <span>{beat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <p className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
              <BadgeCheck className="h-4 w-4 text-primary" />
              Option 1 · Take the refund
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              They finish the Sprint, get their $1,500 back, and walk away with a breakthrough and a
              testimonial. Zero hard feelings — they funded the acquisition model.
            </p>
          </div>
          <div className="rounded-2xl border border-primary/30 bg-blush/40 p-6 shadow-soft">
            <p className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              Option 2 · Roll into Mastermind
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The $1,500 becomes 100% tuition credit toward the Amplify 90-Day Mastermind, plus an
              extra $500 off. Their first 6 weeks were free — and you convert a break-even front-end
              into a full-price back-end client at $0 new CAC.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section: Formal Terms & Conditions                                  */
/* ------------------------------------------------------------------ */

function GuaranteeSection() {
  return (
    <section id="terms" className="scroll-mt-20 border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-primary">
          <FileText className="h-4 w-4" />
          Client agreement
        </div>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            100% Action-Based Money-Back Guarantee Terms
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Clipboard className="h-3.5 w-3.5" />
            E-sign at checkout
          </span>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Have every client e-sign this exact clause immediately upon checkout, before granting
          portal access. It protects cash flow and prevents payment-processor disputes. Client is
          eligible for a 100% refund of the $1,500 tuition upon completion of the 42-day program,
          regardless of subjective or external outcomes, strictly contingent upon verified
          completion of all five execution requirements below.
        </p>

        <div className="mt-8 overflow-hidden rounded-3xl border border-primary/30 bg-card shadow-soft">
          <div className="bg-petal px-6 py-4 text-primary-foreground sm:px-8">
            <p className="flex items-center gap-2 text-sm font-medium text-primary-foreground/85">
              <ShieldCheck className="h-4 w-4" />
              Five execution requirements · all required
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

        <div className="mt-6 rounded-2xl border border-destructive/20 bg-destructive/5 p-6 shadow-soft">
          <p className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
            <ShieldCheck className="h-4 w-4 text-destructive" />
            Forfeiture & Non-Compliance
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Because this guarantee is designed exclusively to reward 100% commitment and execution,
            missing any single deadline, session, or requirement listed above automatically voids
            eligibility for a cash refund. Voiding the refund guarantee does not terminate Client’s
            access to the remaining coaching sessions or materials for the 6-week term. All approved
            refunds are processed within 7–10 business days of the completed Exit Review.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section: Closing Note                                               */
/* ------------------------------------------------------------------ */

function ClosingNote() {
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <Sparkles className="mx-auto h-8 w-8 text-primary" />
        <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Close the guarantee. Plant the rollover. Convert at Week 4.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          The Sprint is the front-end hook that acquires the client at break-even. The Week-4
          rollover into the Amplify 90-Day Mastermind is the back-end profit. Close the action-based
          guarantee, and the rest follows.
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
