// Writes src/generated/seo-meta.json: the site details plus each page's title, description,
// keywords and links, and src/generated/pages/*.json: each page's full text. Parts of the site that every page loads (menu, footer, page titles, routes) import this
// small file instead of src/seo/seo.config.json, whose page texts and FAQs then load only with the
// page that shows them. Runs before every build and dev start.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

import { pruneExpired } from "./expiry.mjs";

// Expired offers and messages are left out (see scripts/expiry.mjs).
const cfg = pruneExpired(JSON.parse(await readFile(new URL("../src/seo/seo.config.json", import.meta.url), "utf8")));
// Only what menus, links, breadcrumbs and page titles need; descriptions and keywords stay in each page's file.
const KEEP = ["title", "service", "city", "areaServed", "topic", "serviceBase", "h1", "label", "expires"];
const pages = Object.fromEntries(
  Object.entries(cfg.pages).map(([path, p]) => [path, Object.fromEntries(KEEP.filter((k) => p[k] !== undefined).map((k) => [k, p[k]]))]),
);
// The home page shows the site FAQs and the first section of /international.
if (cfg.pages["/international"]?.sections) pages["/international"].sections = cfg.pages["/international"].sections.slice(0, 1);
await mkdir(new URL("../src/generated/", import.meta.url), { recursive: true });

// Each page's full text in its own file (src/generated/pages/*.json), loaded only when that page opens.
const pagesDir = new URL("../src/generated/pages/", import.meta.url);
await rm(pagesDir, { recursive: true, force: true });
await mkdir(pagesDir, { recursive: true });
const fileFor = (path) => (path === "/" ? "home" : path.slice(1).replace(/\//g, "__"));
for (const [path, p] of Object.entries(cfg.pages)) await writeFile(new URL(`${fileFor(path)}.json`, pagesDir), JSON.stringify(p));
await writeFile(new URL("../src/generated/seo-meta.json", import.meta.url), JSON.stringify({ site: cfg.site, faqs: cfg.faqs, pages }));
console.log(`seo-meta: ${Object.keys(pages).length} pages`);
