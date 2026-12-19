import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Leaf, Sparkles } from "lucide-react";

import { readCheckoutOrder, type CheckoutOrder } from "@/integrations/payments";

function formatMoney(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "You're in — Naturally Abundant Me" },
      {
        name: "description",
        content: "Your spot in the 6-Week Sprint is confirmed. Here's what happens next.",
      },
      {
        property: "og:title",
        content: "You're in — Naturally Abundant Me",
      },
      {
        property: "og:description",
        content: "Your spot in the 6-Week Sprint is confirmed. Here's what happens next.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  const [order, setOrder] = useState<CheckoutOrder | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    setOrder(readCheckoutOrder());
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="on-dark sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-5 py-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-petal text-primary-foreground shadow-glow">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-foreground sm:text-lg">
              Naturally Abundant Me
            </span>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40"
          >
            Back to audit
          </Link>
        </div>
      </header>

      <main>
        <section className="on-dark relative overflow-hidden border-b border-border/60">
          <div className="absolute inset-0 bg-hero" aria-hidden="true" />
          <div className="relative mx-auto max-w-2xl px-5 py-16 text-center sm:px-8 sm:py-24">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-petal text-primary-foreground shadow-glow">
              <Check className="h-8 w-8" />
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              You're in.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Your spot in the 6-Week Sprint is confirmed. We'll be in touch by email with your
              onboarding details and your first call time. For now — celebrate. You put skin in the
              game, and that's the hardest part.
            </p>

            {hydrated && order ? (
              <div className="mx-auto mt-10 max-w-md rounded-3xl border border-border bg-card p-6 text-left shadow-soft">
                <p className="text-sm font-medium uppercase tracking-wide text-primary">
                  Order summary
                </p>
                <dl className="mt-4 space-y-3">
                  {order.lines?.map((line, i) => (
                    <div key={i} className="flex items-start justify-between gap-4 text-sm">
                      <dt className="text-muted-foreground">
                        {line.name}
                        {line.quantity > 1 ? ` × ${line.quantity}` : ""}
                      </dt>
                      <dd className="font-medium text-foreground">
                        {formatMoney(line.unitAmount * line.quantity, order.currency)}
                      </dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-4 border-t border-border pt-3 text-sm font-semibold">
                    <dt className="text-foreground">Total due today</dt>
                    <dd className="text-foreground">
                      {formatMoney(order.totals?.totalDueToday ?? order.amount, order.currency)}
                    </dd>
                  </div>
                </dl>
                {order.orderId ? (
                  <p className="mt-4 text-xs text-muted-foreground">Order ref: {order.orderId}</p>
                ) : null}
              </div>
            ) : null}

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                to="/growth-portal"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow"
              >
                <Sparkles className="h-4 w-4" />
                Explore the free Growth Portal
              </Link>
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-base font-medium text-foreground backdrop-blur transition-colors hover:bg-blossom/40"
              >
                Back to audit
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 bg-foreground text-background">
        <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-petal text-primary-foreground">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Naturally Abundant Me
            </span>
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
