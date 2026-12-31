// Publishes the GrowWWW app's content as public/app-feed.json on every website build.
// The app (mobile-app/) reads it each time it opens, so one website deploy updates the app too.
// Source: mobile-app/content.json, plus products and portfolio from the data snapshot
// (a fallback for phones on networks that block the database). Never fails the build.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const today = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10); // India date
const read = (p, d) => { try { return JSON.parse(readFileSync(p, "utf8")); } catch { return d; } };

try {
  const content = read("mobile-app/content.json", null);
  if (!content) throw new Error("mobile-app/content.json missing");
  delete content._note;
  content.notices = (content.notices || []).filter((n) => !n.until || n.until >= today);

  const snap = existsSync("src/generated/snapshot-lite.json") ? read("src/generated/snapshot-lite.json", {}) : {};
  const pick = (rows, keys) => (Array.isArray(rows) ? rows.map((r) => Object.fromEntries(keys.map((k) => [k, r[k] ?? null]))) : []);
  const products = pick(snap.products?.filter?.((p) => p.is_active !== false), ["name", "slug", "short_description", "thumbnail_url", "price_label"]);
  const portfolio_projects = pick(snap.portfolio_projects?.filter?.((p) => p.is_published !== false), ["title", "slug", "industry", "location", "summary", "cover_url", "logo_url"]);

  // App icons: copy Google Play icons onto growwww.in, so the app never depends on Google's image
  // server (some phones and networks fail to load it inside the app). The trailing "?" keeps the app's
  // "=s128-rw" size suffix harmless (it becomes a query string).
  mkdirSync("public/images/apps", { recursive: true });
  for (const a of content.apps || []) {
    if (!a.icon || !/^https:\/\/play-lh\.googleusercontent\.com\//.test(a.icon)) continue;
    const file = `public/images/apps/${a.id}.webp`;
    try {
      const res = await fetch(`${a.icon}=s192-rw`, { signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    } catch (e) {
      if (!existsSync(file)) { console.warn(`app-feed: icon for ${a.id} not copied - ${e.message}`); continue; }
    }
    a.icon = `https://www.growwww.in/images/apps/${a.id}.webp?`;
  }

  const body = { ...content, products, portfolio_projects };
  const version = createHash("sha1").update(JSON.stringify(body)).digest("hex").slice(0, 12);
  mkdirSync("public", { recursive: true });
  writeFileSync("public/app-feed.json", JSON.stringify({ version, ...body }));
  console.log(`app-feed: version ${version}, ${content.services?.length ?? 0} services, ${content.notices.length} notices, ${products.length} products, ${portfolio_projects.length} projects`);
} catch (e) {
  console.warn("app-feed: skipped -", e.message);
}
