import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

// Hosted "6-Week Sprint Waitlist" form (your managed CRM form). We render it in
// a fixed-height, internally scrolling iframe. We deliberately do NOT load the
// portal's form_embed.js helper: that script restyles iframes whose src
// contains "/booking/" to full-bleed (width:100vw; margin-left:-50vw;
// overflow:hidden), which would break the booking widgets elsewhere on the
// site once the script has been loaded in this document. A clean fixed-height
// frame renders the form in place and scrolls internally.
const FORM_ID = "edHLByjAAXFkhWMrHD9z";
const FORM_URL = `https://link.growthmonster.app/widget/form/${FORM_ID}`;

export function WaitlistEmbed() {
  const [loaded, setLoaded] = useState(false);

  // Safety net: if onLoad never fires (cross-origin edge cases), never leave
  // the loading veil covering a rendered form.
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative overflow-hidden">
      {!loaded ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-2 bg-background/80 text-sm text-muted-foreground backdrop-blur-sm">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading the waitlist form…
        </div>
      ) : null}
      <iframe
        src={FORM_URL}
        id={`inline-${FORM_ID}`}
        title="6-Week Sprint Waitlist"
        scrolling="auto"
        onLoad={() => setLoaded(true)}
        className="block w-full"
        style={{ width: "100%", height: 470, border: "none", overflow: "auto" }}
      />
    </div>
  );
}
