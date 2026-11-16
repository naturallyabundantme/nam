import * as React from "react";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Copy,
  Heart,
  HeartHandshake,
  Leaf,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { QUESTIONS, DOMAINS, scoreAudit, type AuditResult, type Domain } from "@/lib/audit-data";
import { cn } from "@/lib/utils";
import { BookingDialog } from "./booking-dialog";

type Phase = "quiz" | "result";

const DOMAIN_ICON: Record<Domain, React.ComponentType<{ className?: string }>> = {
  self: Leaf,
  intimate: Heart,
  professional: Briefcase,
};

// Growth Portal community invite. We redirect straight here with UTM tracking
// params appended so the portal/CRM attributes the visit to this audit/site —
// no intermediate form, so people don't have to enter their details twice.
const PORTAL_INVITE_URL =
  "https://portal.mygrowthmonster.com/communities/groups/naturally-abundant-me/home?invite=6afaa7149377883961956457";

function buildPortalUrl() {
  const params = new URLSearchParams({
    utm_source: "relationship-audit",
    utm_medium: "quiz",
    utm_campaign: "naturally-abundant-me",
    utm_content: "free-portal-access",
  });
  return `${PORTAL_INVITE_URL}&${params.toString()}`;
}

function openGrowthPortal() {
  window.location.href = buildPortalUrl();
}

async function copyPortalLink() {
  const url = buildPortalUrl();
  try {
    await navigator.clipboard.writeText(url);
    toast.success("Invite link copied!", {
      description: "Paste it in a new tab to enter the Growth Portal.",
    });
  } catch {
    toast.error("Couldn't copy automatically", {
      description: "Open the link below and bookmark it.",
    });
  }
}

export function AuditQuiz() {
  const [phase, setPhase] = useState<Phase>("quiz");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<AuditResult | null>(null);

  const question = QUESTIONS[current];
  const answered = question ? Boolean(answers[question.id]) : false;

  function select(optionId: string) {
    if (!question) return;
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
    return <ResultView result={result} onRestart={restart} />;
  }

  if (!question) return null;

  const progress = ((current + (answered ? 1 : 0)) / QUESTIONS.length) * 100;

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-9 md:p-11">
      <div className="mb-7 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Sparkles className="h-4 w-4 text-rose" />
          Question {current + 1} of {QUESTIONS.length}
        </div>
        <div className="text-xs font-medium text-muted-foreground">{Math.round(progress)}%</div>
      </div>

      <Progress value={progress} className="mb-9 h-2" />

      <div key={question.id} className="animate-in fade-in slide-in-from-bottom-3 duration-500">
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
                  <Check />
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
        <Button onClick={next} disabled={!answered} size="lg" className="min-w-[10rem]">
          {current === QUESTIONS.length - 1 ? "See my result" : "Continue"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ResultView({ result, onRestart }: { result: AuditResult; onRestart: () => void }) {
  const meta = DOMAINS[result.domain];
  const Icon = DOMAIN_ICON[result.domain];
  const isClarity = result.route === "clarity";

  const [bookingOpen, setBookingOpen] = useState(false);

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
                      onClick={openGrowthPortal}
                    >
                      Prefer to go solo? Explore the Growth Portal
                    </Button>
                    <button
                      type="button"
                      onClick={copyPortalLink}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Copy className="h-3 w-3" />
                      Copy direct-join link
                    </button>
                  </>
                ) : (
                  <>
                    <Button size="lg" onClick={openGrowthPortal}>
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
                    <button
                      type="button"
                      onClick={copyPortalLink}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Copy className="h-3 w-3" />
                      Copy direct-join link
                    </button>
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

      {bookingOpen ? <BookingDialog result={result} onClose={() => setBookingOpen(false)} /> : null}
    </div>
  );
}
