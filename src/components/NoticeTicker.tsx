import { Link } from "react-router-dom";

export type TickerItem = { text: string; to?: string };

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
        {it.to ? (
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
