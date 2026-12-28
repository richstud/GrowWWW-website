import { useState } from "react";
import { Check, MessageCircle, X } from "lucide-react";
import { useSiteContent, waLink } from "@/lib/content";
import { cn } from "@/lib/utils";

/** "Is your pharmacy ready for the UP FSDA order?" self-check, with a WhatsApp message listing what's missing. */
const ITEMS = [
  { id: "site", label: "Your pharmacy has its own public website", hi: "अपनी वेबसाइट है", short: "own website" },
  { id: "licence", label: "It shows the licence number, licence holder and address", hi: "लाइसेंस की जानकारी", short: "licence details" },
  { id: "pharmacist", label: "It shows the pharmacist's name, registration number and photo", hi: "फार्मासिस्ट का नाम, नंबर और फोटो", short: "pharmacist details and photo" },
  { id: "stock", label: "Stock on the website was updated in the last 7 days", hi: "हर हफ्ते स्टॉक अपडेट", short: "weekly stock update" },
  { id: "qr", label: "The website address and a QR code are shown at the counter", hi: "काउंटर पर QR कोड", short: "counter QR code" },
  { id: "price", label: "PTR/PTC price list is online (hospital pharmacies only)", hi: "PTR/PTC प्राइस लिस्ट", short: "PTR/PTC price list", hospitalOnly: true },
];

export default function PharmacyCheck() {
  const contact = useSiteContent("contact");
  const [hospital, setHospital] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const items = ITEMS.filter((i) => !i.hospitalOnly || hospital);
  const missing = items.filter((i) => !done[i.id]);
  const score = items.length - missing.length;
  const ready = missing.length === 0;
  const msg = [
    `Hi GrowWWW, I checked my ${hospital ? "hospital pharmacy" : "medical store"} on your FSDA checker: ${score} of ${items.length} done.`,
    missing.length ? `Missing: ${missing.map((m) => m.short).join(", ")}.` : "",
    "Please show me a demo. Store name and city: ",
  ].filter(Boolean).join("\n");

  return (
    <section id="pharmacy-check" className="px-4 py-16 md:py-20">
      <div className="container mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">Is your pharmacy ready? Check in 30 seconds</h2>
          <p className="mt-3 text-sm text-muted-foreground">Tick what you already have. Based on the UP FSDA order of 1 October 2026.</p>
          <div className="mt-6 flex gap-2" role="group" aria-label="Type of pharmacy">
            {[[false, "Medical store"], [true, "Hospital pharmacy"]].map(([v, l]) => (
              <button key={String(v)} type="button" aria-pressed={hospital === v} onClick={() => setHospital(v as boolean)}
                className={cn("rounded-full border px-5 py-2 text-sm transition-colors", hospital === v ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}>
                {l as string}
              </button>
            ))}
          </div>
          <ul className="mt-6 space-y-3">
            {items.map((i) => (
              <li key={i.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={!!done[i.id]}
                  onClick={() => setDone((d) => ({ ...d, [i.id]: !d[i.id] }))}
                  className={cn("flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors", done[i.id] ? "border-primary/60 bg-primary/5" : "border-border hover:border-primary/60")}
                >
                  <span className={cn("mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border", done[i.id] ? "border-primary bg-primary text-primary-foreground" : "border-border")}>
                    {done[i.id] && <Check className="h-4 w-4" />}
                  </span>
                  <span>
                    <span className="block font-medium">{i.label}</span>
                    <span className="block text-sm text-muted-foreground" lang="hi">{i.hi}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[1.75rem] border border-primary/40 bg-card p-7 md:p-8" aria-live="polite">
            <p className="text-sm text-muted-foreground">Your result</p>
            <p className="mt-2 font-display text-5xl leading-tight">{score} / {items.length}</p>
            <p className="mt-2 font-semibold">{ready ? "Looks ready. Keep the stock updated every week." : score === 0 ? "Not started yet" : "Partly ready"}</p>
            {!ready && (
              <ul className="mt-5 space-y-2 text-sm">
                {missing.map((m) => (
                  <li key={m.id} className="flex gap-2 text-muted-foreground"><X className="mt-0.5 h-4 w-4 flex-shrink-0 text-destructive" /> {m.label}</li>
                ))}
              </ul>
            )}
            <a href={waLink(contact.whatsapp, msg)} target="_blank" rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90">
              <MessageCircle className="h-4 w-4" /> {ready ? "Ask us to check my website" : "Get it fixed: WhatsApp us"}
            </a>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">A quick self-check, not legal advice or an FSDA approval. Your drug inspector decides whether a pharmacy complies.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
