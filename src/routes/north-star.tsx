import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Leaf, Loader2, Menu, Sparkles, Star, X } from "lucide-react";

export const Route = createFileRoute("/north-star")({
  head: () => ({
    meta: [
      { title: "Designing Your Perfect Life — North Star Clarity Session" },
      {
        name: "description",
        content:
          "Trying to do everything at once won't work. In this free North Star Clarity Session, we find the one next step that matters most — so you can keep designing the life you want, one step at a time.",
      },
      {
        property: "og:title",
        content: "Designing Your Perfect Life — North Star Clarity Session",
      },
      {
        property: "og:description",
        content:
          "You don't have to do everything. You just have to know — and take — the next step. A free, focused session to find it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NorthStarPage,
});

// North Star session calendar widget (your managed calendar). Same approach
// as the audit booking dialog: a clean fixed-height iframe that renders the
// hosted widget in place and scrolls internally. We deliberately do NOT load
// form_embed.js — that script restyles any iframe whose src contains
// "/booking/" to full-bleed (width:100vw; margin-left:-50vw; overflow:hidden),
// which shoves the calendar off the edge of the page and leaves only the
// heading visible.
const BOOKING_WIDGET_URL = "https://link.growthmonster.app/widget/booking/lFH3h5VEl42qJLXUdCRP";

function NorthStarPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Review />
        <Calendar />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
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
          <a
            href="#calendar"
            aria-label="Book your session"
            title="Book your session"
            className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow sm:inline-flex"
          >
            <Star className="h-4 w-4" />
            Book now
          </a>
          <Link
            to="/"
            aria-label="Back to audit"
            title="Back to audit"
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
      {open && (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-md sm:hidden">
          <div className="mx-auto max-w-5xl space-y-2 px-5 py-4">
            <a
              href="#calendar"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow"
            >
              <Star className="h-4 w-4" />
              Book now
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
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="on-dark relative overflow-hidden border-b border-border/60">
      <div className="absolute inset-0 bg-hero" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
          <Star className="h-3.5 w-3.5 text-primary" />
          Free · 30 minutes · One clear next step
        </div>
        <h1 className="mx-auto mt-6 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Find out the <span className="bg-petal bg-clip-text text-transparent">#1 thing</span> you
          need to focus on to improve your life.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Trying to do everything at once won't work — it leads straight to overwhelm, analysis
          paralysis, and burnout. All you need is to know what the next step is, and take it. In
          this free, focused session we'll find the one move that matters most right now — so you
          can keep designing the life you want, one clear step at a time.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#calendar"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow"
          >
            <Star className="h-4 w-4" />
            Book now
          </a>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            Pick a time that works for you below.
          </div>
        </div>
      </div>
    </section>
  );
}

function Review() {
  const points = [
    {
      title: "Real, not surface",
      desc: "Someone who can actually see your blind spots — not a checklist.",
    },
    {
      title: "One clear next step",
      desc: "Leave with the next move, not another overwhelming to-do list.",
    },
    {
      title: "Zero pressure",
      desc: "This is a clarity session, not a sales call. You decide what's next.",
    },
  ];
  return (
    <section className="border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            What you get from it
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Clear, kind, and genuinely useful
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blossom/50 text-primary">
                <Star className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
        <figure className="mx-auto mt-16 max-w-2xl rounded-3xl border border-border bg-card p-8 text-center shadow-soft sm:p-10">
          <div className="flex items-center justify-center gap-1" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-petal text-petal" />
            ))}
          </div>
          <blockquote className="mt-6">
            <p className="font-display text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
              &ldquo;Beautiful little taste of the quality heartfelt work that Kushner does. Even in
              a short time I was helped gain clarity and perspective and felt so heard. Very
              grateful for such an experience.&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-6 flex flex-col items-center gap-1 text-sm text-muted-foreground">
            <span className="font-display text-base font-semibold text-foreground">
              Cheyne Kilburn
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Calendar() {
  return (
    <section id="calendar" className="scroll-mt-20 mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="mb-8 text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">
          Book your session
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Choose your time
        </h2>
      </div>
      <BookingCalendar />
    </section>
  );
}

function BookingCalendar() {
  const [loaded, setLoaded] = useState(false);

  // Safety net: if onLoad never fires (cross-origin edge cases), never leave
  // the loading veil covering a rendered calendar.
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
      {!loaded ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-2 bg-background/80 text-sm text-muted-foreground backdrop-blur-sm">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading your calendar…
        </div>
      ) : null}
      <iframe
        src={BOOKING_WIDGET_URL}
        allow="payment"
        scrolling="auto"
        onLoad={() => setLoaded(true)}
        className="block w-full"
        style={{ width: "100%", height: 760, border: "none", overflow: "auto" }}
        title="Book your North Star Clarity Session"
      />
    </div>
  );
}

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
        <p className="mt-4 max-w-md text-sm leading-relaxed text-background/70">
          Growth pathways for the relationships that shape everything — starting with the one you
          have with yourself.
        </p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link to="/sprint" className="text-background/80 transition-colors hover:text-background">
            6-Week Sprint
          </Link>
          <Link
            to="/growth-portal"
            className="text-background/80 transition-colors hover:text-background"
          >
            Free Growth Portal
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
