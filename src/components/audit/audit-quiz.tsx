import * as React from "react";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  Heart,
  HeartHandshake,
  Leaf,
  Mail,
  RefreshCw,
  Sparkles,
  Users,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  QUESTIONS,
  DOMAINS,
  scoreAudit,
  type AuditResult,
  type Domain,
} from "@/lib/audit-data";
import { cn } from "@/lib/utils";

type Phase = "quiz" | "result";

const DOMAIN_ICON: Record<Domain, React.ComponentType<{ className?: string }>> = {
  self: Leaf,
  intimate: Heart,
  professional: Briefcase,
};

interface AuditQuizProps {
  /** Called when the user submits the clarity-session booking form. */
  onBookClarity?: (booking: {
    name: string;
    email: string;
    day: string;
    time: string;
    notes?: string;
  }) => void | Promise<void>;
  /** Called when the user submits the free Growth Portal signup. */
  onJoinPortal?: (signup: { name: string; email: string; domain: Domain }) => void | Promise<void>;
}

export function AuditQuiz({ onBookClarity, onJoinPortal }: AuditQuizProps) {
  const [phase, setPhase] = useState<Phase>("quiz");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<AuditResult | null>(null);

  const question = QUESTIONS[current];
  const answered = Boolean(answers[question?.id]);

  function select(optionId: string) {
    setAnswers((prev) => ({ ...prev, [question.id]: optionId }));
  }

  function next() {
    if (current < QUESTIONS.length - 1) {
      setCurrent((c) => c + 1);
      return;
    }
    const computed = scoreAudit(answers);
    setResult(computed);
    setPhase("result");
  }

  function back() {
    if (current > 0) setCurrent((c) => c - 1);
  }

  function restart() {
    setAnswers({});
    setCurrent(0);
    setResult(null);
    setPhase("quiz");
  }

  if (phase === "result" && result) {
    return <ResultView result={result} onRestart={restart} onBookClarity={onBookClarity} onJoinPortal={onJoinPortal} />;
  }

  const progress = ((current + (answered ? 1 : 0)) / QUESTIONS.length) * 100;

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-9 md:p-11">
      <div className="mb-7 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Sparkles className="h-4 w-4 text-rose" />
          Question {current + 1} of {QUESTIONS.length}
        </div>
        <div className="text-xs font-medium text-muted-foreground">
          {Math.round(progress)}%
        </div>
      </div>

      <Progress value={progress} className="mb-9 h-2" />

      <div
        key={question.id}
        className="animate-in fade-in slide-in-from-bottom-3 duration-500"
      >
        <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {question.prompt}
        </h3>
        {question.helper ? (
          <p className="mt-2 text-sm text-muted-foreground">{question.helper}</p>
        ) : null}

        <div className="mt-7 grid gap-3">
          {question.options.map((opt) => {
            const selected = answers[question.id] === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={selected}
                onClick={() => select(opt.id)}
                className={cn(
                  "group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 sm:p-5",
                  "hover:border-rose/60 hover:bg-blush/60",
                  selected
                    ? "border-primary bg-blossom/40 shadow-glow"
                    : "border-border bg-background",
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 flex-none items-center justify-center rounded-full border-2 transition-colors",
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input text-transparent group-hover:border-rose",
                  )}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-[0.95rem] font-medium leading-snug text-foreground sm:text-base">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          onClick={back}
          disabled={current === 0}
          className="text-muted-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button
          onClick={next}
          disabled={!answered}
          size="lg"
          className="min-w-[10rem]"
        >
          {current === QUESTIONS.length - 1 ? "See my result" : "Continue"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

interface ResultViewProps {
  result: AuditResult;
  onRestart: () => void;
  onBookClarity?: AuditQuizProps["onBookClarity"];
  onJoinPortal?: AuditQuizProps["onJoinPortal"];
}

function ResultView({ result, onRestart, onBookClarity, onJoinPortal }: ResultViewProps) {
  const meta = DOMAINS[result.domain];
  const Icon = DOMAIN_ICON[result.domain];
  const isClarity = result.route === "clarity";

  const [bookingOpen, setBookingOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <div className="bg-petal px-6 py-10 text-primary-foreground sm:px-10 md:py-14">
          <div className="flex items-center gap-2 text-sm font-medium text-primary-foreground/80">
            <Sparkles className="h-4 w-4" />
            Your audit result
          </div>
          <h3 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            {result.headline}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
            {result.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <div className="flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1.5">
              <Icon className="h-4 w-4" />
              <span className="font-medium">{meta.label}</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/80">
              <span className="font-medium text-primary-foreground">Pain level</span>
              <span className="font-display text-lg">{result.painScore}%</span>
            </div>
          </div>
        </div>

        <div className="px-6 py-9 sm:px-10 md:py-11">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Your growth pathways
          </p>
          <p className="mt-1 text-foreground">
            Step-by-step, skill-by-skill — start with any of these:
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {meta.pathways.map((p) => (
              <div
                key={p.title}
                className="flex items-start gap-3 rounded-2xl border border-border bg-blush/40 p-4"
              >
                <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-blossom/60 text-primary">
                  <Leaf className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-medium text-foreground">{p.title}</p>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 rounded-2xl border border-border bg-background p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-medium uppercase tracking-wide text-primary">
                  Recommended for you
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-foreground sm:text-2xl">
                  {isClarity ? "A free clarity session" : "Free Growth Portal access"}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {isClarity
                    ? "One focused call with someone who can see the whole picture and map your way through it — together."
                    : "A free library of skill-based growth pathways you can walk at your own pace. No card, no catch."}
                </p>
              </div>
              <div className="flex flex-none flex-col gap-2 sm:items-end">
                {isClarity ? (
                  <>
                    <Button size="lg" onClick={() => setBookingOpen(true)}>
                      <HeartHandshake className="h-4 w-4" />
                      Book my clarity session
                    </Button>
                    <Button
                      variant="link"
                      size="sm"
                      className="text-muted-foreground"
                      onClick={() => setPortalOpen(true)}
                    >
                      Prefer to go solo? Explore the Growth Portal
                    </Button>
                  </>
                ) : (
                  <>
                    <Button size="lg" onClick={() => setPortalOpen(true)}>
                      <Sparkles className="h-4 w-4" />
                      Get free portal access
                    </Button>
                    <Button
                      variant="link"
                      size="sm"
                      className="text-muted-foreground"
                      onClick={() => setBookingOpen(true)}
                    >
                      Want guided help? Book a clarity session
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onRestart}>
              <RefreshCw className="h-4 w-4" />
              Retake the audit
            </Button>
          </div>
        </div>
      </div>

      {bookingOpen ? (
        <BookingDialog
          result={result}
          onClose={() => setBookingOpen(false)}
          onSubmit={onBookClarity}
        />
      ) : null}

      {portalOpen ? (
        <PortalDialog
          result={result}
          onClose={() => setPortalOpen(false)}
          onSubmit={onJoinPortal}
        />
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------

interface BookingDialogProps {
  result: AuditResult;
  onClose: () => void;
  onSubmit?: AuditQuizProps["onBookClarity"];
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const TIMES = ["9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"];

function BookingDialog({ result, onClose, onSubmit }: BookingDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [day, setDay] = useState(DAYS[0]);
  const [time, setTime] = useState(TIMES[0]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email) return;
    setSubmitting(true);
    try {
      await onSubmit?.({ name, email, day, time, notes });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <DialogShell onClose={onClose} title="Book your free clarity session">
      <form onSubmit={handleSubmit} className="space-y-5">
        <p className="text-sm text-muted-foreground">
          A 30-minute, no-pressure call. We'll look at where{" "}
          <span className="font-medium text-foreground">
            {DOMAINS[result.domain].label.toLowerCase()}
          </span>{" "}
          is holding you back and what your next step actually is.
        </p>
        <Field label="Your name">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="First name"
            className={inputClass}
          />
        </Field>
        <Field label="Email">
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className={inputClass}
          />
        </Field>
        <Field label="Pick a day">
          <div className="flex flex-wrap gap-2">
            {DAYS.map((d) => (
              <Chip key={d} active={day === d} onClick={() => setDay(d)}>
                {d}
              </Chip>
            ))}
          </div>
        </Field>
        <Field label="Pick a time">
          <div className="flex flex-wrap gap-2">
            {TIMES.map((t) => (
              <Chip key={t} active={time === t} onClick={() => setTime(t)}>
                {t}
              </Chip>
            ))}
          </div>
        </Field>
        <Field label="Anything you want me to know? (optional)">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="What's felt heaviest lately?"
            className={cn(inputClass, "resize-none")}
          />
        </Field>
        <Button type="submit" size="lg" disabled={submitting} className="w-full">
          {submitting ? "Booking…" : "Confirm my session"}
        </Button>
      </form>
    </DialogShell>
  );
}

// ---------------------------------------------------------------------------

interface PortalDialogProps {
  result: AuditResult;
  onClose: () => void;
  onSubmit?: AuditQuizProps["onJoinPortal"];
}

function PortalDialog({ result, onClose, onSubmit }: PortalDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    try {
      await onSubmit?.({ name, email, domain: result.domain });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <DialogShell onClose={onClose} title="Get free Growth Portal access">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex items-start gap-3 rounded-2xl bg-blush/50 p-4">
          <Sparkles className="mt-0.5 h-5 w-5 flex-none text-primary" />
          <p className="text-sm text-muted-foreground">
            You'll get instant access to the{" "}
            <span className="font-medium text-foreground">
              {DOMAINS[result.domain].label}
            </span>{" "}
            pathways — starting with {DOMAINS[result.domain].pathways[0].title}.
          </p>
        </div>
        <Field label="Your name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="First name"
            className={inputClass}
          />
        </Field>
        <Field label="Email">
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className={inputClass}
          />
        </Field>
        <Button type="submit" size="lg" disabled={submitting} className="w-full">
          <Mail className="h-4 w-4" />
          {submitting ? "Sending your invite…" : "Send my portal invite"}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Free forever. We'll only email you about your growth.
        </p>
      </form>
    </DialogShell>
  );
}

// ---------------------------------------------------------------------------

function DialogShell({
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/30 p-0 backdrop-blur-sm sm:items-center sm:p-6 animate-in fade-in duration-200"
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

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}

function Chip({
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

const inputClass =
  "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";