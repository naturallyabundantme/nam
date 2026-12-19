import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { getTrackingSessionId, postTrackingEvent } from "@/lib/form-tracking";

const TRACKING_ID = "tk_c9eb03839611442b9162ed534f9d5684";
const LOCATION_ID = "uDrkCUWr9CIY1iBpi0Qc";
const PROJECT_ID = "1794181158723949434";

const inputClass =
  "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

type Status = "idle" | "submitting" | "done";

export function WaitlistForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = firstName.trim();
    const address = email.trim();

    if (!name) {
      setError("Please add your first name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      setError("Please add a valid email address.");
      return;
    }

    setError(null);
    setStatus("submitting");

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      // Do not change after publish — stable slug for workflow Form filter.
      formId: "sprint-waitlist",
      formData: {
        first_name: name,
        email: address,
      },
      formLabels: {
        first_name: "First name",
        email: "Email",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: TRACKING_ID,
      locationId: LOCATION_ID,
      projectId: PROJECT_ID,
      sessionId: getTrackingSessionId(),
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
        source: "ai_studio",
        projectId: PROJECT_ID,
        formName: "6-Week Sprint Waitlist",
      },
    };

    postTrackingEvent(trackingPayload);

    setStatus("done");
    toast.success("You're on the waitlist", {
      description: "We'll reach out personally with the next cohort details.",
    });
  }

  if (status === "done") {
    return (
      <div className="rounded-3xl border border-primary/30 bg-card p-7 text-center shadow-soft sm:p-9">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-petal text-primary-foreground shadow-glow">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-foreground">
          You're on the list, {firstName.trim()}.
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          We'll reach out personally with the next cohort dates, what's involved, and how to claim
          your spot. Keep an eye on {email.trim()}.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-9"
      noValidate
    >
      <div className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-foreground">First name</span>
          <input
            type="text"
            name="first_name"
            autoComplete="given-name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Your first name"
            className={inputClass}
            required
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-foreground">Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
            required
          />
        </label>
      </div>

      {error ? (
        <p role="alert" className="mt-4 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Adding you…
          </>
        ) : (
          <>
            Join the waitlist
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        No payment now. We'll only email you about the Sprint.
      </p>
    </form>
  );
}
