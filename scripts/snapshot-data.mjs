// Saves the public tables to src/generated/snapshot.json before the build, so the site can show
// products, portfolio, client logos and site text even where *.supabase.co is blocked.
// It never fails the build: if a table can't be read, that table's copy is left as it was.
import { mkdir, readFile, writeFile } from "node:fs/promises";

const clientSrc = await readFile(new URL("../src/integrations/supabase/config.ts", import.meta.url), "utf8");
const url = process.env.VITE_SUPABASE_URL || clientSrc.match(/https:\/\/[a-z0-9]+\.supabase\.co/)?.[0];
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || clientSrc.match(/eyJ[\w-]+\.[\w-]+\.[\w-]+/)?.[0];

const tables = {
  products: "select=*&is_active=eq.true&order=display_order.asc",
  portfolio_projects: "select=*&is_published=eq.true&order=is_featured.desc,display_order.asc,created_at.desc",
  client_logos: "select=*&order=display_order.asc",
  site_content: "select=key,value",
};

// Saved into the page code (src/generated/snapshot.json) so pages show it without waiting.
const outFile = new URL("../src/generated/snapshot.json", import.meta.url);
await mkdir(new URL("../src/generated/", import.meta.url), { recursive: true });
let saved = {};
try { saved = JSON.parse(await readFile(outFile, "utf8")); } catch { /* first build */ }

if (!url || !key) {
  console.warn("snapshot-data: no Supabase URL/key found, skipping");
} else {
  for (const [table, query] of Object.entries(tables)) {
    try {
      const res = await fetch(`${url}/rest/v1/${table}?${query}`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      saved[table] = rows;
      console.log(`snapshot-data: ${table} ${rows.length} rows`);
    } catch (e) {
      console.warn(`snapshot-data: ${table} not saved (${e.message})`);
    }
  }
}
for (const t of Object.keys(tables)) saved[t] ??= [];
await writeFile(outFile, JSON.stringify(saved));
// A light copy goes into the main page code for instant lists: long texts are left out and come
// from the live database, or from the full copy above (loaded only when needed).
const LONG = ["description", "body", "content", "challenge", "solution", "result", "results", "story", "testimonial"];
const lite = Object.fromEntries(Object.entries(saved).map(([t, rows]) => [t, rows.map((r) => Object.fromEntries(Object.entries(r).filter(([k]) => !LONG.includes(k))))]));
await writeFile(new URL("../src/generated/snapshot-lite.json", import.meta.url), JSON.stringify(lite));
