import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Leaf, Sparkles, Zap } from "lucide-react";

import { PaymentUpsellBlock } from "@/integrations/payments";

export const Route = createFileRoute("/vip-accelerator")({
  head: () => ({
    meta: [
      { title: "Your VIP Accelerator — One-Time Offer" },
      {
        name: "description",
        content:
          "Add two private 1:1 deep-dive breakthrough sessions to your 6-Week Sprint. A one-time upgrade, only available right now.",
      },
      {
        property: "og:title",
        content: "Your VIP Accelerator — One-Time Offer",
      },
      {
        property: "og:description",
        content:
          "Add two private 1:1 deep-dive breakthrough sessions to your 6-Week Sprint. A one-time upgrade, only available right now.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VipAcceleratorPage,
});

// Replace with the real VIP Accelerator product ID once it's added in
// More → Payments. Until then the offer card shows a friendly placeholder
// instead of mounting the (product-less) upsell block.
const VIP_ACCELERATOR_PRODUCT_ID = "";

function VipAcceleratorPage() {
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
            to="/thank-you"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-blossom/40"
          >
            <ArrowLeft className="h-4 w-4" />
            No thanks
          </Link>
        </div>
      </header>

      <main>
        <section className="on-dark relative overflow-hidden border-b border-border/60">
          <div className="absolute inset-0 bg-hero" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 sm:py-20">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/70 px-3 py-1.5 text-xs font-medium text-primary backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              One-time offer · Only available on this page
            </div>
            <h1 className="mx-auto mt-6 max-w-2xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              Wait — before you start the Sprint,{" "}
              <span className="bg-petal bg-clip-text text-transparent">go deeper, faster.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              You just claimed your spot. Add the{" "}
              <strong className="font-semibold text-foreground">VIP Accelerator</strong> and get two
              private 1:1 deep-dive breakthrough sessions with Josh — the fast lane for the work
              that matters most to you. This upgrade is only offered right now, on this page.
            </p>
          </div>
        </section>

        <section className="border-b border-border/60 bg-blush/30">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="overflow-hidden rounded-3xl border-2 border-primary bg-card shadow-glow">
              <div className="bg-petal px-6 py-5 text-primary-foreground sm:px-8">
                <div className="flex items-center gap-2 text-sm font-medium text-primary-foreground/85">
                  <Zap className="h-4 w-4" />
                  VIP Accelerator · Point-of-sale upgrade
                </div>
              </div>
              <div className="px-6 py-8 sm:px-8 sm:py-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Two private 1:1 breakthrough sessions
                </h2>
                <ul className="mt-6 space-y-3">
                  {[
                    "Two private deep-dive sessions with Josh, one-on-one",
                    "Bring your hardest block and leave with a clear way through it",
                    "Scheduled inside the Sprint, when momentum is peaking",
                    "The fast lane for people who want more than the group container",
                  ].map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-sm text-foreground sm:text-base"
                    >
                      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-blossom/60 text-primary">
                        <Check className="h-3 w-3" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 w-full">
                  {VIP_ACCELERATOR_PRODUCT_ID ? (
                    <PaymentUpsellBlock
                      productId={VIP_ACCELERATOR_PRODUCT_ID}
                      nextPath="/thank-you"
                    />
                  ) : (
                    <div className="rounded-2xl border border-dashed border-border bg-background/60 px-5 py-6 text-center text-sm text-muted-foreground">
                      Add the{" "}
                      <strong className="font-semibold text-foreground">VIP Accelerator</strong>{" "}
                      product in More → Payments to activate this one-click upgrade.
                    </div>
                  )}
                </div>

                <div className="mt-6 text-center">
                  <Link
                    to="/thank-you"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    No thanks, just the Sprint
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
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
