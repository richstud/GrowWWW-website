// Time-limited content in src/seo/seo.config.json:
// - a page with "expires": "YYYY-MM-DD" is dropped (from pages, sitemap and links) after that day, India time;
// - any list item (FAQ, ticker message...) with "until": "YYYY-MM-DD" is dropped after that day.
// Used by every build script, so a build after the date publishes nothing out of date.
export const isPast = (day, now = Date.now()) => !!day && now > new Date(`${day}T23:59:59+05:30`).getTime();

const strip = (v, now) =>
  Array.isArray(v)
    ? v.filter((x) => !(x && typeof x === "object" && isPast(x.until, now))).map((x) => strip(x, now))
    : v && typeof v === "object"
      ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, strip(x, now)]))
      : v;

export function pruneExpired(cfg, now = Date.now()) {
  const gone = new Set(Object.entries(cfg.pages).filter(([, p]) => isPast(p.expires, now)).map(([k]) => k));
  const pages = {};
  for (const [path, p] of Object.entries(cfg.pages)) {
    if (gone.has(path)) continue;
    const q = strip(p, now);
    if (q.related) q.related = q.related.filter((r) => !gone.has(r));
    pages[path] = q;
  }
  return { ...cfg, pages, expired: [...gone] };
}
