import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
// Small copy of the SEO config (site details and page titles) - see scripts/seo-meta.mjs.
import seo from "@/generated/seo-meta.json";

/**
 * "GrowWWW is on Google Play" section. Shown on the home page, the algo trading and
 * software service pages, algo platform pages / guides and algo + software city pages.
 * scripts/prerender-seo.mjs writes the same text into those pages' HTML for search engines.
 */
type Variant = "default" | "algo" | "software";
const APP = (seo.site as { app?: { playUrl: string; page: string; live?: boolean } }).app;

const COPY: Record<Variant, { title: string; text: string; points: string[]; shot: string; alt: string }> = {
  default: {
    title: "GrowWWW is now on Google Play",
    text: "Carry GrowWWW in your pocket. Explore our software, website, automation and algo trading work, watch a live algo demo and send us your project in under a minute.",
    points: ["Free, no ads, no sign-up", "Live algo trading demo", "One-tap call, WhatsApp or enquiry"],
    shot: "/images/app/app-home.webp",
    alt: "GrowWWW Android app home screen",
  },
  algo: {
    title: "See an algo bot trade, live on your phone",
    text: "The free GrowWWW app has a live algo demo: watch a sample bot take an entry, set its stop loss and target, and exit on its own. Then send us your strategy from the app.",
    points: ["Simulated data, no money at risk", "Entries, stop loss and exits shown live", "Send your strategy in a minute"],
    shot: "/images/app/app-algo.webp",
    alt: "Live algo trading demo in the GrowWWW Android app",
  },
  software: {
    title: "Our own app is live on Google Play",
    text: "The GrowWWW app is an example of what we build: a fast Android app connected to our enquiry system. Download it, try it, and imagine your business in its place.",
    points: ["Built and published by GrowWWW", "Same enquiry system as our website", "We publish apps under your name too"],
    shot: "/images/app/app-services.webp",
    alt: "Services screen of the GrowWWW Android app",
  },
};

export function PlayAppBanner({ variant = "default" }: { variant?: Variant }) {
  // Hidden until the app is approved on Google Play (site.app.live in seo.config.json).
  if (!APP || !APP.live) return null;
  const c = COPY[variant];
  return (
    <section className="px-4 py-16 md:py-20" aria-labelledby={`play-app-${variant}`}>
      <div className="container relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-3xl border border-primary/30 bg-[hsl(32_18%_7%)] p-6 sm:p-10 md:grid-cols-[1.25fr_0.75fr] md:p-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(hsl(38_65%_62%/0.22),transparent_70%)]" aria-hidden />
        <div className="relative">
          <p className="text-sm font-semibold text-primary">Android app</p>
          <h2 id={`play-app-${variant}`} className="mt-2 font-display text-3xl leading-tight md:text-5xl">{c.title}</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{c.text}</p>
          <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-1">
            {c.points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="h-4 w-4 flex-shrink-0 text-primary" /> {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={APP.playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Get it on Google Play <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link to={APP.page} className="group inline-flex items-center gap-2 rounded-full border border-primary/50 px-6 py-3 font-semibold text-primary hover:bg-primary/10">
              About the app <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-48 sm:w-56">
          <div className="rounded-[2rem] border-[6px] border-[hsl(30_10%_14%)] bg-black shadow-[0_30px_60px_-25px_#000,0_0_0_1px_hsl(38_65%_62%/0.4)]">
            <img src={c.shot} alt={c.alt} width={540} height={960} loading="lazy" className="block w-full rounded-[1.6rem]" />
          </div>
        </div>
      </div>
    </section>
  );
}
