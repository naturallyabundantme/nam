import * as React from "react";
import { useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";

import { DOMAINS, type AuditResult } from "@/lib/audit-data";
import { cn } from "@/lib/utils";

// Clarity-session booking widget (your managed calendar). The embed iframe
// loads the hosted widget; the child-side resizer (iframeResizer.contentWindow)
// ships inside that page. The parent-side helper — `window.iFrameResize`,
// exposed by form_embed.js — is what auto-sizes the iframe to its content.
// form_embed.js does NOT auto-bind standalone iframes, so we inject it once
// and explicitly bind it to our iframe's id after it mounts.
const BOOKING_WIDGET_URL = "https://link.growthmonster.app/widget/booking/6xCDLpgK5AR7LgwTh5Hw";
const FORM_EMBED_SCRIPT = "https://link.growthmonster.app/js/form_embed.js";
const IFRAME_ID = "958bkq4BcBw4urdQte97_1794183879859";

/* eslint-disable @typescript-eslint/no-explicit-any */
type IframeResizer = (options: Record<string, unknown>, target: string) => void;

export function BookingDialog({ result, onClose }: { result: AuditResult; onClose: () => void }) {
  const [loaded, setLoaded] = useState(false);

  // Inject the parent-side resizer helper once. It exposes window.iFrameResize,
  // which we bind to our iframe so the hosted booking widget auto-sizes.
  useEffect(() => {
    if (!document.querySelector(`script[src="${FORM_EMBED_SCRIPT}"]`)) {
      const script = document.createElement("script");
      script.src = FORM_EMBED_SCRIPT;
      script.type = "text/javascript";
      script.async = true;
      document.body.appendChild(script);
    }

    // Wait until the helper is defined, then bind it to our iframe. Polls
    // briefly because the script loads async.
    let cancelled = false;
    let tries = 0;
    const bind = () => {
      if (cancelled) return;
      const resizer = (window as any).iFrameResize as IframeResizer | undefined;
      const el = document.getElementById(IFRAME_ID);
      if (resizer && el) {
        try {
          resizer({ log: false, checkOrigin: false, direction: "bottom" }, `#${IFRAME_ID}`);
        } catch {
          /* ignore — fallback height still shows the calendar */
        }
        return;
      }
      if (++tries < 60) setTimeout(bind, 100);
    };
    bind();

    return () => {
      cancelled = true;
    };
  }, []);

  // Safety net: even if onLoad never fires (cross-origin edge cases), never
  // leave the loading veil covering a rendered calendar.
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <DialogShell title="Book your free clarity session" onClose={onClose}>
      <p className="mb-4 text-sm text-muted-foreground">
        We'll focus on{" "}
        <span className="font-medium text-foreground">
          {DOMAINS[result.domain].label.toLowerCase()}
        </span>{" "}
        — pick a time that works for you.
      </p>
      <div className="relative overflow-hidden rounded-2xl border border-border bg-background">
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
          id={IFRAME_ID}
          className="block w-full"
          style={{ width: "100%", border: "none", overflow: "auto", minHeight: 760 }}
          title="Book your free clarity session"
        />
      </div>
    </DialogShell>
  );
}

export function DialogShell({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/30 p-0 backdrop-blur-sm animate-in fade-in duration-200 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-border bg-card p-6 shadow-soft animate-in slide-in-from-bottom-6 sm:rounded-3xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted"
        >
          <X className="h-4 w-4" />
        </button>
        <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}

export function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-input bg-background text-foreground hover:border-rose hover:bg-blush/50",
      )}
    >
      {children}
    </button>
  );
}

export const inputClass =
  "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
