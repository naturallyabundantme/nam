import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { getTrackingSessionId, postTrackingEvent } from "@/lib/form-tracking";

const TRACKING_ID = "tk_c9eb03839611442b9162ed534f9d5684";
const LOCATION_ID = "uDrkCUWr9CIY1iBpi0Qc";
const PROJECT_ID = "1794181158723949434";
// Registered CRM custom field that carries the SMS verification code.
const VERIFICATION_CODE_FIELD_ID = "aanr3dcuZvOSTQDweVKa";

const inputClass =
  "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

type Step = "details" | "verify" | "done";

const digitsOnly = (value: string) => value.replace(/\D/g, "");

function isValidPhone(value: string) {
  const digits = digitsOnly(value);
  return digits.length >= 8 && digits.length <= 15;
}

function deviceType() {
  return /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop";
}

function sendDetailsEvent(name: string, address: string, phoneValue: string) {
  postTrackingEvent({
    type: "external_form_submission",
    timestamp: Date.now(),
    // Do not change after publish — stable slug for workflow Form filter.
    formId: "sprint-waitlist",
    formData: {
      first_name: name,
      email: address,
      phone: phoneValue,
    },
    formLabels: {
      first_name: "First name",
      email: "Email",
      phone: "Phone",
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
      deviceType: deviceType(),
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName: "6-Week Sprint Waitlist",
    },
  });
}

function sendVerificationEvent(phoneValue: string, codeValue: string) {
  postTrackingEvent(
    {
      type: "external_form_submission",
      timestamp: Date.now(),
      // Do not change after publish — stable slug for workflow Form filter.
      formId: "sprint-waitlist-verify",
      formData: {
        phone: phoneValue,
      },
      formLabels: {
        phone: "Phone",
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
        deviceType: deviceType(),
        source: "ai_studio",
        projectId: PROJECT_ID,
        formName: "6-Week Sprint Waitlist — Phone Verification",
      },
    },
    {
      customFields: {
        [VERIFICATION_CODE_FIELD_ID]: { value: codeValue, label: "Verification Code" },
      },
    },
  );
}

export function WaitlistForm() {
  const [step, setStep] = useState<Step>("details");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleDetailsSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = firstName.trim();
    const address = email.trim();
    const mobile = phone.trim();

    if (!name) {
      setError("Please add your first name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      setError("Please add a valid email address.");
      return;
    }
    if (!isValidPhone(mobile)) {
      setError("Please add a valid mobile number, including your country code.");
      return;
    }

    setError(null);
    setBusy(true);
    sendDetailsEvent(name, address, mobile);
    setBusy(false);
    setCode("");
    setStep("verify");
    toast.success("Code on its way", {
      description: `We've texted a 6-digit code to ${mobile}.`,
    });
  }

  function handleVerifySubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entered = digitsOnly(code);

    if (entered.length !== 6) {
      setError("Enter the 6-digit code we texted you.");
      return;
    }

    setError(null);
    setBusy(true);
    sendVerificationEvent(phone.trim(), entered);
    setBusy(false);
    setStep("done");
    toast.success("Mobile verified", {
      description: "You're on the waitlist — we'll be in touch with the next cohort details.",
    });
  }

  function handleResend() {
    setError(null);
    sendDetailsEvent(firstName.trim(), email.trim(), phone.trim());
    toast.success("New code sent", {
      description: `Check ${phone.trim()} for a fresh 6-digit code.`,
    });
  }

  if (step === "done") {
    return (
      <div className="rounded-3xl border border-primary/30 bg-card p-7 text-center shadow-soft sm:p-9">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-petal text-primary-foreground shadow-glow">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-foreground">
          You're on the list, {firstName.trim()}.
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Your mobile is verified. We'll reach out personally with the next cohort dates, what's
          involved, and how to claim your spot. Keep an eye on {email.trim()}.
        </p>
      </div>
    );
  }

  if (step === "verify") {
    return (
      <form
        onSubmit={handleVerifySubmit}
        className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-9"
        noValidate
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-petal text-primary-foreground shadow-soft">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground">
          Verify your mobile
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          We've texted a 6-digit code to{" "}
          <span className="font-medium text-foreground">{phone.trim()}</span>. Enter it below to
          confirm your spot on the waitlist.
        </p>

        <label className="mt-6 block space-y-1.5">
          <span className="text-sm font-medium text-foreground">Verification code</span>
          <input
            type="text"
            name="verification_code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(digitsOnly(e.target.value).slice(0, 6))}
            placeholder="123456"
            className={`${inputClass} text-center text-lg tracking-[0.4em]`}
            required
          />
        </label>

        {error ? (
          <p role="alert" className="mt-4 text-sm font-medium text-destructive">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={busy}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow disabled:opacity-70"
        >
          {busy ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Verifying…
            </>
          ) : (
            <>
              Verify and join
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        <div className="mt-5 flex flex-col items-center gap-2 text-sm">
          <button
            type="button"
            onClick={handleResend}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Didn't get it? Send a new code
          </button>
          <button
            type="button"
            onClick={() => {
              setError(null);
              setCode("");
              setStep("details");
            }}
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Edit my details
          </button>
        </div>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleDetailsSubmit}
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
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-foreground">Mobile number</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+61 400 000 000"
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
        disabled={busy}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-medium text-primary-foreground shadow-soft transition-all hover:shadow-glow disabled:opacity-70"
      >
        {busy ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending your code…
          </>
        ) : (
          <>
            Join the waitlist
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        No payment now. We'll text you a 6-digit code to confirm your number, then only email you
        about the Sprint.
      </p>
    </form>
  );
}
