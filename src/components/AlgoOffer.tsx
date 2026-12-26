import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { QuoteLink } from "@/components/QuoteLink";
import { whatsappLink } from "@/components/WhatsAppButton";

/** Starting price for custom algo builds, shown on every algo page. */
export const ALGO_FROM = "₹60,000";

const STEPS = [
  ["Share your rules", "Entry, exit, stop-loss and position size, in plain words or a screenshot."],
  ["Backtest", "We test the rules on past data and show you the results honestly."],
  ["Paper trade", "The bot runs without real money first, so you see it behave live."],
  ["Go live", "On your own broker account, with daily loss limits and Telegram alerts."],
];

const LINKS: [string, string][] = [
  ["/algo-trading/zerodha-kite-api-developer", "Zerodha"],
  ["/algo-trading/dhan-api-developer", "Dhan"],
  ["/algo-trading/upstox-api-developer", "Upstox"],
  ["/algo-trading/angel-one-smartapi-developer", "Angel One"],
  ["/algo-trading/fyers-api-developer", "Fyers"],
  ["/algo-trading/shoonya-finvasia-api-developer", "Shoonya"],
  ["/algo-trading/icici-breeze-api-developer", "ICICI Breeze"],
  ["/algo-trading/kotak-neo-api-developer", "Kotak Neo"],
  ["/algo-trading/delta-exchange-trading-bot-developer", "Delta Exchange"],
  ["/algo-trading/static-ip-for-algo-trading", "Static IP setup"],
  ["/algo-trading/vps-cloud-server-for-algo-trading", "Cloud server (VPS)"],
  ["/algo-trading/make-trading-bot-sebi-compliant", "SEBI compliance"],
];

/**
 * Free strategy check offer for algo pages: the starting price, how a build works, and links to the
 * broker and SEBI pages. Plain markup, no images, so it adds nothing noticeable to page weight.
 */
export function AlgoOffer({ context }: { context?: string }) {
  const msg = `Hi GrowWWW, I'd like a free strategy check${context ? ` (${context})` : ""}. My broker is: `;
  return (
    <section className="border-y border-primary/30 bg-[hsl(38_40%_8%)] px-4 py-14 md:py-16" aria-labelledby="algo-offer">
      <div className="container mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <h2 id="algo-offer" className="font-display text-4xl leading-[1.05] md:text-5xl">Free strategy check</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Send us your trading rules. We'll tell you if they can be automated on your broker, what it would take and a fixed price, at no cost.
            </p>
            <p className="mt-5 text-base">
              Custom algo bots from <strong className="font-display text-3xl font-semibold text-primary">{ALGO_FROM}</strong>
              <span className="block text-sm text-muted-foreground">Final price in a fixed written quote. Broker, data and server fees are separate.</span>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <QuoteLink className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[hsl(var(--primary-glow))]">
                Get my free strategy check <ArrowRight className="h-4 w-4" />
              </QuoteLink>
              <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:border-primary">
                <MessageCircle className="h-4 w-4" /> Send rules on WhatsApp
              </a>
            </div>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="bg-background p-6">
                <span className="font-display text-sm text-primary">Step {i + 1}</span>
                <span className="mt-1 block text-lg font-semibold">{t}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{d}</span>
              </li>
            ))}
          </ol>
        </div>
        <nav aria-label="Brokers and setup we automate" className="mt-10">
          <p className="text-sm text-muted-foreground">Brokers and setup we handle</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {LINKS.map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="inline-block rounded-full border border-border px-4 py-1.5 text-sm hover:border-primary hover:text-primary">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
