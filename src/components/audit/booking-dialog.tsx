import * as React from "react";
import { useState } from "react";
import { Calendar, Check, HeartHandshake, Loader2, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { DOMAINS, type AuditResult, type Domain } from "@/lib/audit-data";
import { CALENDAR_ID, LOCATION_ID, fetchFreeSlots, submitBooking } from "@/lib/booking";
import { cn } from "@/lib/utils";

const DOMAIN_LABEL: Record<Domain, string> = {
  self: "Self",
  intimate: "Intimate & Friends",
  professional: "Professional",
};

export function BookingDialog({ result, onClose }: { result: AuditResult; onClose: () => void }) {
  const [slotsByDate, setSlotsByDate] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetchFreeSlots(14)
      .then((data) => {
        if (!active) return;
        const parsed: Record<string, string[]> = {};
        for (const [dateKey, value] of Object.entries(data)) {
          const slots = (value as { slots?: string[] })?.slots ?? [];
          if (slots.length) parsed[dateKey] = slots;
        }
        setSlotsByDate(parsed);
        const firstDate = Object.keys(parsed).sort()[0];
        if (firstDate) setSelectedDate(firstDate);
      })
      .catch(() => {
        if (active) setError("Couldn't load available times right now.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const dates = Object.keys(slotsByDate).sort();
  const timesForSelected = selectedDate ? (slotsByDate[selectedDate] ?? []) : [];

  function formatSlotLabel(iso: string): string {
    try {
      return new Date(iso).toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  }

  function formatDateLabel(dateKey: string): string {
    try {
      return new Date(dateKey + "T12:00:00").toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
    } catch {
      return dateKey;
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || !phone) {
      toast.error("Please add your name, email, and phone.");
      return;
    }
    if (!selectedSlot) {
      toast.error("Please pick a time.");
      return;
    }
    setSubmitting(true);
    const parts = name.trim().split(/\s+/);
    const firstName = parts[0] ?? name.trim();
    const lastName = parts.slice(1).join(" ") || firstName;
    try {
      await submitBooking({
        locationId: LOCATION_ID,
        calendarId: CALENDAR_ID,
        firstName,
        lastName,
        email,
        phone,
        selectedSlot,
        notes,
        customFields: [
          { id: "86AA6kQflYVz9WqE95Gh", field_value: DOMAIN_LABEL[result.domain] },
          { id: "Fq9UGbeTuz5kQ8WckQ7d", field_value: String(result.painScore) },
        ],
      });
      setDone(true);
      toast.success("Your clarity session is booked. Check your inbox!");
    } catch {
      toast.error("Something went wrong booking your session. Try again?");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <DialogShell title="You're booked" onClose={onClose}>
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blossom/50 text-primary">
            <Check className="h-7 w-7" />
          </span>
          <p className="text-foreground">
            We've sent a confirmation to <span className="font-semibold">{email}</span>. Your
            clarity session is on the calendar.
          </p>
          <Button className="mt-2" onClick={onClose}>
            Done
          </Button>
        </div>
      </DialogShell>
    );
  }

  return (
    <DialogShell title="Book your free clarity session" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <p className="text-sm text-muted-foreground">
          A 30-minute, no-pressure call. We'll look at where{" "}
          <span className="font-medium text-foreground">
            {DOMAINS[result.domain].label.toLowerCase()}
          </span>{" "}
          is holding you back and what your next step actually is.
        </p>

        <div className="rounded-2xl border border-border bg-blush/40 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
            <Calendar className="h-4 w-4 text-primary" />
            Pick a time
          </div>
          {loading ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading available times…
            </div>
          ) : error ? (
            <p className="text-sm text-destructive">{error}</p>
          ) : dates.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No open sessions in the next two weeks — email us and we'll find a time.
            </p>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {dates.map((d) => (
                  <Chip
                    key={d}
                    active={selectedDate === d}
                    onClick={() => {
                      setSelectedDate(d);
                      setSelectedSlot(null);
                    }}
                  >
                    {formatDateLabel(d)}
                  </Chip>
                ))}
              </div>
              {selectedDate ? (
                <div className="flex flex-wrap gap-2">
                  {timesForSelected.map((iso) => (
                    <Chip
                      key={iso}
                      active={selectedSlot === iso}
                      onClick={() => setSelectedSlot(iso)}
                    >
                      {formatSlotLabel(iso)}
                    </Chip>
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>

        <Field label="Your name">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="First and last name"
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
        <Field label="Phone">
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(555) 123-4567"
            className={inputClass}
          />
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
        <Button type="submit" size="lg" disabled={submitting || !selectedSlot} className="w-full">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Booking…
            </>
          ) : (
            <>
              <HeartHandshake className="h-4 w-4" />
              Confirm my session
            </>
          )}
        </Button>
      </form>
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
