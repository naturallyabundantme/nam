import { useState } from "react";
import { ArrowRight, Loader2, Mail, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { DOMAINS, type AuditResult, type Domain } from "@/lib/audit-data";
import { submitPortalSignup } from "@/lib/portal-tracking";
import { DialogShell, Field, inputClass } from "./booking-dialog";

// Portal community invite link. After the audit-taker submits their name +
// email, we redirect here with those values prefilled as query params so they
// don't have to re-enter them at the portal signup form.
const PORTAL_INVITE_URL =
  "https://portal.mygrowthmonster.com/communities/groups/naturally-abundant-me/home?invite=6af10d7d38e4bb73e05ae04d";

const DOMAIN_LABEL: Record<Domain, string> = {
  self: "Self",
  intimate: "Intimate & Friends",
  professional: "Professional",
};

export function PortalDialog({ result, onClose }: { result: AuditResult; onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    const [firstName, ...rest] = name.trim().split(/\s+/);
    const first = firstName || name.trim() || "Friend";
    const last = rest.join(" ");
    try {
      submitPortalSignup({
        firstName: first,
        lastName: last,
        email,
        domainLabel: DOMAIN_LABEL[result.domain],
        painLevel: result.painScore,
      });
      setDone(true);
      toast.success("Opening your Growth Portal now!");

      // Append common variations of prefill query parameters so that whatever
      // field naming convention the client portal signup page reads (e.g.
      // firstName, first_name, name, email), the values are present.
      const params = new URLSearchParams({
        invite: "6af10d7d38e4bb73e05ae04d",
        firstName: first,
        first_name: first,
        lastName: last,
        last_name: last,
        name: name.trim() || first,
        fullName: name.trim() || first,
        full_name: name.trim() || first,
        email,
      });
      window.location.href = `https://portal.mygrowthmonster.com/communities/groups/naturally-abundant-me/home?${params.toString()}`;
    } catch {
      toast.error("Something went wrong. Try again?");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <DialogShell title="You're in" onClose={onClose}>
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blossom/50 text-primary">
            <Mail className="h-7 w-7" />
          </span>
          <p className="text-foreground">
            Taking you to the Growth Portal now — your name and email are already filled in.
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Redirecting…
          </div>
        </div>
      </DialogShell>
    );
  }

  return (
    <DialogShell title="Get free Growth Portal access" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex items-start gap-3 rounded-2xl bg-blush/50 p-4">
          <Sparkles className="mt-0.5 h-5 w-5 flex-none text-primary" />
          <p className="text-sm text-muted-foreground">
            You'll get instant access to the{" "}
            <span className="font-medium text-foreground">{DOMAINS[result.domain].label}</span>{" "}
            pathways — starting with {DOMAINS[result.domain].pathways[0]?.title}.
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
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Opening your portal…
            </>
          ) : (
            <>
              <ArrowRight className="h-4 w-4" />
              Access the Growth Portal
            </>
          )}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Free forever. We'll only email you about your growth.
        </p>
      </form>
    </DialogShell>
  );
}
