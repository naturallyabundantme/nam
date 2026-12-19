import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flame,
  Leaf,
  Loader2,
  Menu,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  X,
} from "lucide-react";

import { PaymentCheckoutBlock, getCatalogProduct } from "@/integrations/payments";

/** Internal product id for the 6-Week Sprint, configured in Payments. */
const SPRINT_PRODUCT_ID = "6afe756baae9def6dda0f20d";
const SELECTION_KEY = "vibe.checkout.selection.v1";

export const Route = createFileRoute("/sprint")({
  head: () => ({
    meta: [
      { title: "The 6-Week Sprint — One Transformation, Skin in the Game" },
      {
        name: "description",
        content:
          "A 6-week intensive that turns overwhelm into momentum. Put skin in the game, do the work, earn your deposit back — then roll it into the full program when you're ready.",
      },
      {
        property: "og:title",
        content: "The 6-Week Sprint — One Transformation, Skin in the Game",
      },
      {
        property: "og:description",
        content:
          "Six focused weeks. One clear transformation. A deposit that holds you accountable and a guarantee that rewards the work — then rolls into the program that follows.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SprintPage,
});

function SprintPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Offer />
        <Inside />
        <Guarantee />
        <Enroll />
        <Review />
        <FinalCta />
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
            href="#enroll"
            aria-label="Start the sprint"
            title="Start the sprint"
            className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow sm:inline-flex"
          >
            <Flame className="h-4 w-4" />
            Start the sprint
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
              href="#enroll"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow"
            >
              <Flame className="h-4 w-4" />
              Start the sprint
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
          <Flame className="h-3.5 w-3.5 text-primary" />
          6-Week Sprint · Limited cohort
        </div>
        <h1 className="mx-auto mt-6 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Stop trying to fix everything.{" "}
          <span className="bg-petal bg-clip-text text-transparent">
            Six weeks, one clear transformation.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          You weren't born knowing how to use your mind any more than your body — both take
          practice. The 6-Week Sprint is the intensive that gives you the one skill that moves
          everything. Your deposit isn't a fee — it's an investment in showing up, and the guarantee
          rewards you for doing the work.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#enroll"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow"
          >
            <Flame className="h-4 w-4" />
            Claim your spot
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            to="/north-star"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-base font-medium text-foreground backdrop-blur transition-colors hover:bg-blossom/40"
          >
            <Star className="h-4 w-4 text-primary" />
            Not sure? Try a free session first
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Earn-it-back guarantee
          </span>
          <span className="flex items-center gap-1.5">
            <Target className="h-4 w-4 text-primary" />
            One measurable 6-week milestone
          </span>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">The trap</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Trying to do everything at once is how nothing gets done
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          You know there are things you could be doing right now to improve your life. That list
          gets long, the overwhelm creeps in, and analysis paralysis sets in. So you either give up
          — or push through until you burn out. Both are horrible outcomes. The Sprint exists to end
          that loop.
        </p>
      </div>
    </section>
  );
}

function Offer() {
  const levers = [
    {
      icon: Target,
      tag: "Lever 01",
      title: "Skin in the game",
      desc: "You put a deposit down upfront to join the cohort. It's not a fee — it's an investment in showing up. Skin in the game is what turns 'I should' into 'I'm doing it.'",
    },
    {
      icon: ShieldCheck,
      tag: "Lever 02",
      title: "The earn-it-back guarantee",
      desc: "Show up to every call, complete every worksheet, run the daily tracker — and hit your 6-week milestone — and you earn your full tuition back as credit toward what comes next. Do the work, win it back.",
    },
  ];
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">How it's built</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Two levers, one offer designed to actually get you there
          </h2>
          <p className="mt-3 text-muted-foreground">
            The Sprint isn't a course you buy and forget. It's a money model engineered around
            accountability, reward, and a clear next step.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {levers.map((l) => (
            <div
              key={l.title}
              className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-petal text-primary-foreground shadow-soft">
                  <l.icon className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {l.tag}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{l.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{l.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Inside() {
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
      desc: "This is where momentum peaks. We hold your 1:1 roadmap call, lock in your win, and map exactly what comes next — so you leave week four with the breakthrough and a clear path forward.",
    },
    {
      n: "05",
      title: "Hold it through the hard day",
      desc: "The fallback plan that means a bad day never costs you the streak. You learn to regulate the emotion without it running the show.",
    },
    {
      n: "06",
      title: "Make it stick — and earn it back",
      desc: "Prove the milestone and earn your full tuition back as credit toward what comes next. You leave with a skill that's yours for life, not another to-do list.",
    },
  ];
  return (
    <section className="border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            Inside the sprint
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Six weeks, skill by skill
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

function Guarantee() {
  const rules = [
    "Attend 100% of the weekly calls",
    "Complete all six weekly implementation worksheets",
    "Run the daily habit tracker every day",
    "Hit your defined 6-week milestone",
  ];
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="overflow-hidden rounded-3xl border border-primary bg-card shadow-glow">
          <div className="bg-petal px-6 py-10 text-primary-foreground sm:px-10 md:py-12">
            <div className="flex items-center gap-2 text-sm font-medium text-primary-foreground/80">
              <ShieldCheck className="h-4 w-4" />
              The earn-it-back guarantee
            </div>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Do the work, earn your tuition back
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              Your deposit is an investment in doing the work. Life coaching outcomes can feel
              subjective, so we tie the guarantee to measurable execution — not a vibe. Meet every
              one of these and you earn your full tuition back as credit toward what comes next — so
              these six weeks end up costing you nothing:
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {rules.map((r) => (
                <li
                  key={r}
                  className="flex items-start gap-2.5 rounded-2xl bg-primary-foreground/15 px-4 py-3 text-sm font-medium text-primary-foreground"
                >
                  <Check className="mt-0.5 h-4 w-4 flex-none" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Enroll() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [product, setProduct] = useState<{
    name: string;
    price: number;
    currency: string;
  } | null>(null);

  // Load the Sprint product from the catalog and pre-select its price so the
  // checkout form sells only this product (not every configured product).
  useEffect(() => {
    let cancelled = false;
    void getCatalogProduct(SPRINT_PRODUCT_ID)
      .then((p) => {
        if (cancelled) return;
        const price = p.prices.find((pr) => !pr.sold_out) ?? p.prices[0];
        if (!price) {
          setStatus("error");
          setErrorMsg("This offer isn't available right now. Please check back shortly.");
          return;
        }
        try {
          window.localStorage.setItem(
            SELECTION_KEY,
            JSON.stringify({ items: [{ priceId: price.id, quantity: 1 }] }),
          );
        } catch {
          // localStorage may be unavailable (private mode); the block still
          // reads its own fallback, so we continue.
        }
        setProduct({ name: p.name, price: price.amount, currency: price.currency ?? "USD" });
        setStatus("ready");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setStatus("error");
        setErrorMsg(
          err instanceof Error
            ? "We couldn't load the checkout. Please refresh or try again."
            : "We couldn't load the checkout. Please refresh or try again.",
        );
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const fmt = (amount: number, currency: string) =>
    new Intl.NumberFormat(undefined, { style: "currency", currency }).format(amount);

  return (
    <section id="enroll" className="scroll-mt-20 border-b border-border/60 bg-blush/30">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">Enroll now</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Claim your spot in the 6-Week Sprint
          </h2>
          <p className="mt-3 text-muted-foreground">
            Six focused weeks. One clear transformation. Your deposit is skin in the game — and the
            earn-it-back guarantee rewards the work. Complete the form below to enroll.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-md rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-display text-base font-semibold text-foreground">
                {product?.name ?? "6-Week Sprint"}
              </p>
              <p className="text-xs text-muted-foreground">One-time deposit · Cohort enrollment</p>
            </div>
            {product && (
              <p className="font-display text-xl font-semibold text-foreground">
                {fmt(product.price, product.currency)}
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 w-full">
          {status === "loading" && (
            <div className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card p-10 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading your order form…
            </div>
          )}
          {status === "error" && (
            <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
              {errorMsg}
            </div>
          )}
          {status === "ready" && (
            <PaymentCheckoutBlock
              layout="two-step"
              fields={{ phone: "optional" }}
              upsellPath="/vip-accelerator"
              onSuccess={() => navigate({ to: "/thank-you" })}
            />
          )}
        </div>
        <p className="mx-auto mt-6 max-w-xl text-center text-xs text-muted-foreground">
          Your deposit is your skin in the game. Complete your details to claim your spot in the
          cohort — we'll be in touch with your onboarding and first call time.
        </p>
      </div>
    </section>
  );
}

function Review() {
  const reishaVideo =
    "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f954816af8d2d.mp4";
  const reishaPoster =
    "https://vibe.filesafe.space/1794181158723949434/assets/a3a6780f-00d8-427d-9d5b-49bc8cceabae.png";
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">Real results</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            People who came in stuck left with their life back
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* Reisha — video testimonial */}
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <div className="aspect-video w-full bg-foreground/5">
              <video
                src={reishaVideo}
                poster={reishaPoster}
                controls
                playsInline
                preload="none"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center gap-3 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-petal font-display text-sm font-semibold text-primary-foreground">
                R
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Reisha Terene</p>
                <p className="text-xs text-muted-foreground">Sprint graduate</p>
              </div>
            </div>
          </div>
          {/* Cheyne — star testimonial */}
          <figure className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 shadow-soft sm:p-10">
            <div>
              <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-petal text-petal" />
                ))}
              </div>
              <blockquote className="mt-5">
                <p className="font-display text-lg font-medium leading-relaxed text-foreground">
                  &ldquo;Beautiful little taste of the quality heartfelt work that Kushner does.
                  Even in a short time I was helped gain clarity and perspective and felt so heard.
                  Very grateful for such an experience.&rdquo;
                </p>
              </blockquote>
            </div>
            <figcaption className="mt-6 text-sm text-muted-foreground">
              <span className="font-display text-base font-semibold text-foreground">
                Cheyne Kilburn
              </span>
            </figcaption>
          </figure>
        </div>
        {/* Reisha — written letter */}
        <figure className="mt-6 rounded-3xl border border-primary/20 bg-blush/40 p-8 shadow-soft sm:p-10">
          <Quote className="h-8 w-8 text-primary/40" />
          <blockquote className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-foreground/90 sm:text-lg">
            <p>
              Hi Josh, when we first started these sessions I was still very much caught up in the
              reactiveness with my ex-husband &amp; our property settlement (also other
              relationships to a smaller degree). Over these few weeks I've come to a different
              level of awareness where I accept that I am 100% in control of how I allow events,
              comments, external factors &amp; internal fear-based thinking create my
              reality/experience. I have a new respect for this world &amp; the life that I have
              &amp; regard it more as a gift than a realm that I really didn't want to be in or a
              part of.
            </p>
            <p>
              Thanks to you Josh &amp; your willingness to listen without judgement &amp; grounding
              through simple strategies &amp; ways of thinking that have assisted me in getting to
              the place that I am. I'm still learning but am excited about that. My son sees the
              change in me &amp; I'm more of an inspiration to him now than ever before, so for that
              I'm truly grateful &amp; feel really blessed.
            </p>
          </blockquote>
          <figcaption className="mt-6 text-sm text-muted-foreground">
            <span className="font-display text-base font-semibold text-foreground">
              Much love, Reish xo
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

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
          <a
            href="#enroll"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow"
          >
            <Flame className="h-4 w-4" />
            Claim your spot
          </a>
          <Link
            to="/growth-portal"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-base font-medium text-foreground backdrop-blur transition-colors hover:bg-blossom/40"
          >
            <Leaf className="h-4 w-4 text-primary" />
            Or start free in the Growth Portal
          </Link>
        </div>
      </div>
    </section>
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
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-background/10 pt-6 text-xs text-background/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Growth Monster.</p>
          <p>Naturally Abundant Me is a service offered by Growth Monster.</p>
        </div>
      </div>
    </footer>
  );
}
