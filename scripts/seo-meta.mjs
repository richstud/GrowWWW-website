// Writes src/generated/seo-meta.json: the site details plus each page's title, description and
// keywords. Parts of the site that every page loads (menu, footer, page titles, routes) import this
// small file instead of src/seo/seo.config.json, whose page texts and FAQs then load only with the
// page that shows them. Runs before every build and dev start.
import { mkdir, readFile, writeFile } from "node:fs/promises";

const cfg = JSON.parse(await readFile(new URL("../src/seo/seo.config.json", import.meta.url), "utf8"));
const KEEP = ["title", "description", "keywords", "service", "city", "areaServed", "topic"];
const pages = Object.fromEntries(
  Object.entries(cfg.pages).map(([path, p]) => [path, Object.fromEntries(KEEP.filter((k) => p[k] !== undefined).map((k) => [k, p[k]]))]),
);
// The home page shows the site FAQs and the first section of /international.
if (cfg.pages["/international"]?.sections) pages["/international"].sections = cfg.pages["/international"].sections.slice(0, 1);
await mkdir(new URL("../src/generated/", import.meta.url), { recursive: true });
await writeFile(new URL("../src/generated/seo-meta.json", import.meta.url), JSON.stringify({ site: cfg.site, faqs: cfg.faqs, pages }));
console.log(`seo-meta: ${Object.keys(pages).length} pages`);
