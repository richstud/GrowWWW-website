import { Link } from "react-router-dom";

/** `to`: a page on this site. `href`: another site (opens in a new tab). `icon: "play"`: the Google Play symbol. */
export type TickerItem = { text: string; to?: string; href?: string; icon?: "play" };

// Google Play symbol, drawn inline so it needs no image download.
const PlayIcon = () => (
  <svg viewBox="0 0 30 33" className="mr-2 inline-block h-[1.1em] w-auto flex-shrink-0 align-[-0.15em]" aria-hidden="true">
    <path d="M1.3.6 17.5 16.5 1.3 32.4C.8 32 .5 31.3.5 30.4V2.6C.5 1.7.8 1 1.3.6Z" fill="#00a0ff" />
    <path d="M22.9 21.9 17.5 16.5 22.9 11.1l6.5 3.7c1.9 1.1 1.9 2.8 0 3.9l-6.5 3.2Z" fill="#ffd500" />
    <path d="M22.9 21.9 17.5 16.5 1.3 32.4c.6.6 1.6.7 2.7.1l18.9-10.6Z" fill="#ff3a44" />
    <path d="M22.9 11.1 4 .5C2.9-.1 1.9 0 1.3.6l16.2 15.9 5.4-5.4Z" fill="#00f076" />
  </svg>
);

/**
 * A gold-edged bar whose messages scroll right to left, like a news ticker. It pauses on hover or
 * keyboard focus, and for reduced-motion users it shows the messages as a still, wrapped list.
 * Pure CSS (the shared .marquee styles), so it adds no script weight.
 */
export function NoticeTicker({ items, label = "Notice" }: { items: TickerItem[]; label?: string }) {
  // Same reading pace whatever the length: about 6 characters a second.
  const speed = `${Math.max(20, Math.round(items.reduce((n, it) => n + it.text.length + 6, 0) / 6))}s`;
  const row = (copy: boolean) =>
    items.map((it) => (
      <li key={`${copy}-${it.text}`} className="flex flex-shrink-0 items-center" data-copy={copy || undefined} aria-hidden={copy || undefined}>
        {it.href ? (
          <a href={it.href} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined} className="flex items-center whitespace-nowrap px-6 text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline sm:text-base">
            {it.icon === "play" && <PlayIcon />}
            {it.text}
          </a>
        ) : it.to ? (
          <Link to={it.to} tabIndex={copy ? -1 : undefined} className="whitespace-nowrap px-6 text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline sm:text-base">
            {it.text}
          </Link>
        ) : (
          <span className="whitespace-nowrap px-6 text-sm font-medium text-foreground sm:text-base">{it.text}</span>
        )}
        <span className="text-primary" aria-hidden>✦</span>
      </li>
    ));
  return (
    <div className="px-4 pt-8">
      <section
        aria-label={label}
        className="marquee container mx-auto max-w-7xl rounded-xl border border-primary/50 bg-primary/[0.07] py-3"
        style={{ ["--marquee-speed" as string]: speed }}
      >
        <ul className="marquee-track">
          {row(false)}
          {row(true)}
        </ul>
      </section>
    </div>
  );
}
