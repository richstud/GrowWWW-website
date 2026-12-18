// Saves the public tables to public/data/*.json before the build, so the site can show
// products, portfolio, client logos and site text even where *.supabase.co is blocked.
// It never fails the build: if a table can't be read, that table's copy is left as it was.
import { mkdir, readFile, writeFile } from "node:fs/promises";

const clientSrc = await readFile(new URL("../src/integrations/supabase/client.ts", import.meta.url), "utf8");
const url = process.env.VITE_SUPABASE_URL || clientSrc.match(/https:\/\/[a-z0-9]+\.supabase\.co/)?.[0];
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || clientSrc.match(/eyJ[\w-]+\.[\w-]+\.[\w-]+/)?.[0];

const tables = {
  products: "select=*&is_active=eq.true&order=display_order.asc",
  portfolio_projects: "select=*&is_published=eq.true&order=is_featured.desc,display_order.asc,created_at.desc",
  client_logos: "select=*&order=display_order.asc",
  site_content: "select=key,value",
};

const outDir = new URL("../public/data/", import.meta.url);
await mkdir(outDir, { recursive: true });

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
      await writeFile(new URL(`${table}.json`, outDir), JSON.stringify(rows));
      console.log(`snapshot-data: ${table} ${rows.length} rows`);
    } catch (e) {
      console.warn(`snapshot-data: ${table} not saved (${e.message})`);
    }
  }
}
