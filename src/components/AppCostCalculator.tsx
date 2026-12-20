import { useMemo, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { useSiteContent, waLink } from "@/lib/content";

/**
 * App development cost calculator (on /guides/app-development-cost-india).
 * Estimates build hours from the chosen features and turns them into a price range and timeline.
 * The rates below are GrowWWW's: change them here if pricing changes.
 */
const RATE_PER_HOUR = { low: 1500, high: 2000 }; // INR, under US$25/hour
const MIN_PROJECT = 85000; // INR, about US$1,000
const BASE_HOURS = 60; // set-up, design system, testing and store publishing
const HOURS_PER_WEEK = 30;

const PLATFORMS = [
  { id: "android", label: "Android only", factor: 1 },
  { id: "both", label: "Android + iOS (Flutter)", factor: 1.15 },
];
const DESIGNS = [
  { id: "standard", label: "Clean, proven layout", factor: 1 },
  { id: "custom", label: "Fully custom design", factor: 1.25 },
];
const FEATURES = [
  { id: "login", label: "Login with mobile OTP", hours: 16 },
  { id: "profiles", label: "User profiles", hours: 10 },
  { id: "catalogue", label: "Product or service catalogue", hours: 24 },
  { id: "orders", label: "Cart and orders", hours: 32 },
  { id: "payments", label: "Payments (UPI, cards)", hours: 20 },
  { id: "bookings", label: "Bookings or appointments", hours: 32 },
  { id: "push", label: "Push notifications", hours: 10 },
  { id: "whatsapp", label: "WhatsApp alerts and chat", hours: 16 },
  { id: "tracking", label: "Maps and live tracking", hours: 40 },
  { id: "admin", label: "Admin panel for your team", hours: 60 },
  { id: "subscriptions", label: "Memberships or subscriptions", hours: 24 },
  { id: "reviews", label: "Ratings and reviews", hours: 10 },
  { id: "languages", label: "Hindi and other languages", hours: 12 },
  { id: "reports", label: "Reports and analytics", hours: 20 },
];

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const round5k = (n: number) => Math.round(n / 5000) * 5000;

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        active ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:border-primary/60"
      }`}
    >
      <span className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border ${active ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/50"}`}>
        {active && <Check className="h-3 w-3" />}
      </span>
      {children}
    </button>
  );
}

export default function AppCostCalculator() {
  const contact = useSiteContent("contact");
  const [platform, setPlatform] = useState("both");
  const [design, setDesign] = useState("standard");
  const [picked, setPicked] = useState<string[]>(["login", "catalogue", "push", "admin"]);

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const est = useMemo(() => {
    const p = PLATFORMS.find((x) => x.id === platform)!.factor;
    const d = DESIGNS.find((x) => x.id === design)!.factor;
    const hours = (BASE_HOURS + FEATURES.filter((f) => picked.includes(f.id)).reduce((a, f) => a + f.hours, 0)) * p * d;
    const low = Math.max(MIN_PROJECT, round5k(hours * RATE_PER_HOUR.low));
    const high = Math.max(low + 15000, round5k(hours * 1.2 * RATE_PER_HOUR.high));
    const weeks = [Math.max(3, Math.round(hours / HOURS_PER_WEEK)), Math.max(4, Math.round((hours * 1.3) / HOURS_PER_WEEK))];
    return { low, high, weeks };
  }, [platform, design, picked]);

  const message = [
    "Hi GrowWWW, I used your app cost calculator.",
    `Platform: ${PLATFORMS.find((x) => x.id === platform)!.label}`,
    `Design: ${DESIGNS.find((x) => x.id === design)!.label}`,
    `Features: ${FEATURES.filter((f) => picked.includes(f.id)).map((f) => f.label).join(", ") || "basic app"}`,
    `Estimate shown: ${inr(est.low)} - ${inr(est.high)}. Please send me an exact quote.`,
  ].join("\n");

  return (
    <section id="app-cost-calculator" className="px-4 py-16 md:py-20">
      <div className="container mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">App cost calculator</h2>
          {/* Phones: keep the estimate in view while choosing features. */}
          <div className="sticky top-20 z-10 -mx-4 mt-4 border-y border-primary/40 bg-background/95 px-4 py-3 backdrop-blur lg:hidden">
            <span className="text-sm text-muted-foreground">Estimate </span>
            <span className="font-semibold">{inr(est.low)} – {inr(est.high)}</span>
            <span className="text-sm text-muted-foreground"> · {est.weeks[0]}–{est.weeks[1]} weeks</span>
          </div>
          <fieldset className="mt-8">
            <legend className="text-sm font-semibold">Where should the app run?</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {PLATFORMS.map((x) => (
                <Choice key={x.id} active={platform === x.id} onClick={() => setPlatform(x.id)}>{x.label}</Choice>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="text-sm font-semibold">Design</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {DESIGNS.map((x) => (
                <Choice key={x.id} active={design === x.id} onClick={() => setDesign(x.id)}>{x.label}</Choice>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="text-sm font-semibold">Features</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <Choice key={f.id} active={picked.includes(f.id)} onClick={() => toggle(f.id)}>{f.label}</Choice>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[1.75rem] border border-primary/40 bg-card p-8" aria-live="polite">
            <p className="text-sm text-muted-foreground">Estimated cost</p>
            <p className="mt-2 font-display text-4xl leading-tight md:text-5xl">
              {inr(est.low)} – {inr(est.high)}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">Estimated time</p>
            <p className="mt-1 text-xl font-semibold">
              {est.weeks[0]}–{est.weeks[1]} weeks
            </p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              An estimate for a GrowWWW build, including the admin set-up, testing and store publishing. Running costs such as store fees and hosting are separate. Send your choices and we'll reply with a fixed quote.
            </p>
            <a
              href={waLink(contact.whatsapp, message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> Get an exact quote on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
