import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Flame, Sparkles, Star, Calendar, ArrowRight, ShieldCheck } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";

export const Route = createFileRoute("/waitlist-confirmed")({
  head: () => ({
    meta: [
      { title: "You're on the Waitlist — Naturally Abundant Me 6-Week Sprint" },
      {
        name: "description",
        content:
          "Your spot on the 6-Week Sprint waitlist is locked in. Here's what happens next and how to prepare.",
      },
      {
        property: "og:title",
        content: "You're on the Waitlist — Naturally Abundant Me 6-Week Sprint",
      },
      {
        property: "og:description",
        content:
          "Your spot on the 6-Week Sprint waitlist is locked in. Cohorts are strictly capped — we'll notify you first.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WaitlistConfirmedPage,
});

function WaitlistConfirmedPage() {
  const nextSteps = [
    {
      step: "01",
      title: "Priority cohort notification",
      desc: "Cohorts are intentionally kept small to ensure hands-on coaching. When the doors open for the next intake, waitlist members get first access 24 hours before public release.",
    },
    {
      step: "02",
      title: "The $600 deposit & Earn-It-Back roll forward",
      desc: "You'll receive the invitation link to secure your $600 seat deposit. Remember: complete the program steps and 100% of your deposit rolls forward into your next transformation.",
    },
    {
      step: "03",
      title: "Onboarding & prep workbook",
      desc: "Once enrolled, your onboarding portal will unlock with your daily non-negotiables tracker and week-1 alignment workbook.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="on-dark sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-5 py-4 sm:px-8">
          <BrandLogo />
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/sprint"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40"
            >
              <Flame className="h-3.5 w-3.5 text-primary" />
              Sprint details
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40"
            >
              Back to audit
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="on-dark relative overflow-hidden border-b border-border/60">
          <div className="absolute inset-0 bg-hero" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 sm:py-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Waitlist confirmed · Priority access unlocked
            </div>

            <span className="mx-auto mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-petal text-primary-foreground shadow-glow">
              <Check className="h-8 w-8 stroke-[2.5]" />
            </span>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              You're on the waitlist.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Thank you for stepping up. We've received your details and reserved your priority spot
              for the upcoming 6-Week Sprint.
            </p>

            <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-border bg-card/80 p-6 text-left shadow-soft backdrop-blur sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                What happens next
              </p>
              <div className="mt-5 space-y-5">
                {nextSteps.map((s) => (
                  <div key={s.step} className="flex items-start gap-3.5">
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-blossom/50 font-display text-xs font-bold text-primary">
                      {s.step}
                    </span>
                    <div>
                      <h2 className="text-sm font-semibold text-foreground">{s.title}</h2>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* In the meantime CTAs */}
            <div className="mt-12 text-center">
              <p className="text-sm font-medium text-foreground">
                Want to build momentum while you wait?
              </p>
              <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  to="/growth-portal"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow sm:w-auto"
                >
                  <Sparkles className="h-4 w-4" />
                  Free Growth Portal pathways
                </Link>
                <Link
                  to="/north-star"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-blossom/40 sm:w-auto"
                >
                  <Star className="h-4 w-4 text-primary" />
                  Book a North Star Session
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Free resources while you wait */}
        <section className="bg-blush/30 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Immediate Action
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Two ways to begin right now
              </h2>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blossom/50 text-primary">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                    Free Growth Portal
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Access our 3 free step-by-step pathways for Mindset, Self-Mastery, and Intimate
                    Relationships. No credit card, no expiration.
                  </p>
                </div>
                <Link
                  to="/growth-portal"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  Open Growth Portal
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blossom/50 text-primary">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                    North Star Clarity Session
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Feeling overwhelmed trying to fix everything at once? Let's spend 30 minutes
                    finding the #1 thing you need to focus on first.
                  </p>
                </div>
                <Link
                  to="/north-star"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  Book your free session
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-foreground text-background">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <BrandLogo textClassName="text-background" />
            <div className="flex items-center gap-4 text-xs text-background/70">
              <Link to="/sprint" className="hover:text-background">
                6-Week Sprint
              </Link>
              <Link to="/north-star" className="hover:text-background">
                North Star Session
              </Link>
              <Link to="/growth-portal" className="hover:text-background">
                Growth Portal
              </Link>
              <Link to="/" className="hover:text-background">
                Relationship Audit
              </Link>
            </div>
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-background/10 pt-6 text-xs text-background/50 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Growth Monster.</p>
            <p>Naturally Abundant Me is a service offered by Growth Monster.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
