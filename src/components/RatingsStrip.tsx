import seo from "@/generated/seo-meta.json";

type Profile = { label: string; href: string; rating?: string };

// Ratings from the profiles listed in the SEO config (Clutch, Justdial, Google). Review counts are left out on purpose.
const RATED = (seo.site as { profiles?: Profile[] }).profiles?.filter((p) => p.rating) ?? [];

/** Five stars, filled to the rating (4.4 fills four and two-fifths). Drawn inline: no image downloads. */
const Stars = ({ value }: { value: number }) => {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  const row = (cls: string) => (
    <span className={`flex gap-[2px] ${cls}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-[15px] w-[15px] flex-shrink-0" aria-hidden="true">
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
  return (
    <span className="relative inline-flex">
      {row("text-foreground/15")}
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}>
        {row("text-primary")}
      </span>
    </span>
  );
};

/**
 * Client ratings, moving right to left. Each rating links to its profile so visitors can check it.
 * Pure CSS (shared .marquee styles): pauses on hover, and stands still for reduced-motion users.
 */
export function RatingsStrip({ className = "" }: { className?: string }) {
  if (RATED.length === 0) return null;
  // Repeat the set so the band is always full, then a second copy makes the loop seamless.
  const set = [...RATED, ...RATED, ...RATED];
  const item = (p: Profile, i: number, copy: boolean) => (
    <li key={`${copy}-${i}`} className="flex flex-shrink-0 items-center" aria-hidden={copy || i >= RATED.length || undefined}>
      <a
        href={p.href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={copy || i >= RATED.length ? -1 : undefined}
        aria-label={`Rated ${p.rating} out of 5 on ${p.label}`}
        className="flex items-center gap-2.5 whitespace-nowrap px-5 text-sm text-foreground hover:text-primary"
      >
        <span className="font-display text-xl font-semibold leading-none text-primary">{p.rating}</span>
        <Stars value={Number(p.rating)} />
        <span className="font-medium">on {p.label}</span>
      </a>
      <span className="h-4 w-px bg-primary/30" aria-hidden />
    </li>
  );
  return (
    <section aria-label="Client ratings" className={`marquee max-w-xl rounded-full border border-primary/40 bg-background/60 py-2.5 backdrop-blur-sm ${className}`} style={{ ["--marquee-speed" as string]: "26s" }}>
      <ul className="marquee-track">
        {set.map((p, i) => item(p, i, false))}
        {set.map((p, i) => item(p, i, true))}
      </ul>
    </section>
  );
}
