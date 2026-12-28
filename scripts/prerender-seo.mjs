// GrowWWW - SEO step that runs after `vite build` (see "build" in package.json).
//
// For every page in src/seo/seo.config.json it writes a real HTML file
// (dist/about.html, dist/services/web-design.html, ...) that already contains:
//   - its own <title>, description, canonical URL, Open Graph / Twitter tags
//   - structured data (organisation, plus Service / FAQ where relevant)
//   - readable page text inside <div id="root"> for search engines, AI search and link previews
// React replaces that text as soon as the app loads, so visitors see the normal site.
// It also writes dist/sitemap.xml, dist/404.html and dist/_spa.html (used for /products/<slug>).
// Published portfolio projects and products are read from Supabase at build time, so each
// case study and product gets its own crawlable page and sitemap entry. Rebuild after adding them.
// No extra npm packages are needed.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pruneExpired } from "./expiry.mjs";
import { mdToHtml } from "../src/lib/markdown.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(root, process.argv[2] || "dist");
// Expired offers are left out of the pages and the sitemap (see scripts/expiry.mjs).
const seo = pruneExpired(JSON.parse(readFileSync(join(root, "src/seo/seo.config.json"), "utf8")));
const { site, pages, faqs } = seo;
const template = readFileSync(join(DIST, "index.html"), "utf8");

// Public Supabase values (same as the website uses) - read from .env if present.
const envFile = (() => {
  try {
    return readFileSync(join(root, ".env"), "utf8");
  } catch {
    return "";
  }
})();
const envVal = (k) => process.env[k] || (envFile.match(new RegExp(`^${k}="?([^"\\n]*)"?`, "m")) || [])[1] || "";
const SB_URL = envVal("VITE_SUPABASE_URL");
const SB_KEY = envVal("VITE_SUPABASE_PUBLISHABLE_KEY");
async function fetchRows(table, query) {
  if (!SB_URL || !SB_KEY) return [];
  try {
    const res = await fetch(`${SB_URL}/rest/v1/${table}?${query}`, { headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` } });
    if (!res.ok) throw new Error(res.status + " " + (await res.text()));
    return await res.json();
  } catch (e) {
    console.warn(`  seo: couldn't load ${table} from Supabase (${e.message}) - skipping`);
    return [];
  }
}

const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ld = (obj, page = false) =>
  `<script type="application/ld+json"${page ? ' data-seo="page"' : ""}>${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

const NAV = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/products", "Products"],
  ["/portfolio", "Portfolio"],
  ["/contact", "Contact"],
];
const SERVICE_LINKS = Object.entries(pages).filter(([p]) => p.startsWith("/services/"));

function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

// Where a service is offered: a city page names its city, an international page its region,
// and every other page the full list in site.serviceArea (India plus the countries we work with).
function areaFor(page) {
  if (page.city) return { "@type": "City", name: page.city };
  if (page.areaServed && typeof page.areaServed === "object") return page.areaServed;
  if (page.areaServed && page.areaServed !== "all") return site.regionAreas[page.areaServed];
  return site.serviceArea;
}

function serviceSchema(path, page) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.service,
    description: page.description,
    url: site.origin + path,
    provider: { "@id": site.organization["@id"] },
    areaServed: areaFor(page),
  };
}

const cityFaqs = (city) => [
  { q: `Do you have an office in ${city}?`, a: `Yes. GrowWWW has a team in ${city}, along with our other offices, and we can meet in person or work over phone, WhatsApp and video calls.` },
  { q: `How much does a website cost in ${city}?`, a: "It depends on pages, features (like online payments or a product catalogue) and content. After a free consultation we send a written quote with a clear scope and no hidden charges." },
  { q: `Can you help my ${city} business show up on Google Maps?`, a: `Yes. We set up and optimise your Google Business Profile, build ${city}-focused service pages and collect reviews so you appear in local "near me" searches.` },
  { q: "How soon will you respond?", a: "We reply to every enquiry within 24–48 hours. For anything urgent, call or WhatsApp us." },
];
const faqLd = (list) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
// Topic pages (algo platform pages and guides): body sections with inline [label](/path) links.
const inline = (text) => esc(text).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
const plain = (text) => String(text ?? "").replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1");
const figureHtml = (f) => `<figure><img src="${f.src}" alt="${esc(f.alt)}" width="${f.width}" height="${f.height}" loading="lazy" /></figure>`;
function sectionHtml(sec) {
  let h = `<h2>${esc(sec.h2)}</h2>`;
  if (sec.intro) h += `<p>${inline(sec.intro)}</p>`;
  for (const p of sec.paras || []) h += `<p>${inline(p)}</p>`;
  if (sec.bullets) h += `<ul>${sec.bullets.map((b) => `<li>${inline(b)}</li>`).join("")}</ul>`;
  if (sec.qa) h += sec.qa.map((x) => `<h3>${esc(x.q)}</h3><p>${inline(x.a)}</p>`).join("");
  if (sec.cta) h += `<p><a href="/contact">${esc(sec.cta)}</a></p>`;
  if (sec.steps) h += `<ol>${sec.steps.map((st) => `<li><h3>${esc(st.title)}</h3><p>${inline(st.text)}</p></li>`).join("")}</ol>`;
  if (sec.links) h += `<ul>${sec.links.map((l) => `<li><a href="${l.to}">${esc(l.label)}</a>${l.text ? ` - ${esc(l.text)}` : ""}</li>`).join("")}</ul>`;
  return h;
}
function topicSchemas(path, page) {
  const base = pages[page.serviceBase];
  const crumbs = [
    { name: "Home", item: site.origin + "/" },
    ...(base ? [{ name: base.label || base.h1, item: site.origin + page.serviceBase }] : []),
    { name: page.h1, item: site.origin + path },
  ];
  const list = [{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
  }];
  if (page.topic === "guide") list.push({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.description,
    url: site.origin + path,
    mainEntityOfPage: site.origin + path,
    image: site.origin + (page.figure?.src || site.shareImage),
    datePublished: page.published,
    dateModified: page.updated,
    author: { "@id": site.organization["@id"] },
    publisher: { "@id": site.organization["@id"] },
    keywords: page.keywords,
  });
  if (page.topic === "tool" && page.widget) list.push({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: page.h1,
    description: page.description,
    url: site.origin + path,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any (web browser)",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    publisher: { "@id": site.organization["@id"] },
  });
  return list;
}
// "GrowWWW is on Google Play" text - same copy as src/components/PlayAppBanner.tsx.
const APP_COPY = {
  default: ["GrowWWW is now on Google Play", "Carry GrowWWW in your pocket. Explore our software, website, automation and algo trading work, watch a live algo demo and send us your project in under a minute."],
  algo: ["See an algo bot trade, live on your phone", "The free GrowWWW app has a live algo demo: watch a sample bot take an entry, set its stop loss and target, and exit on its own. Then send us your strategy from the app."],
  software: ["Our own app is live on Google Play", "The GrowWWW app is an example of what we build: a fast Android app connected to our enquiry system. Download it, try it, and imagine your business in its place."],
};
const appHtml = (variant) => site.app?.live
  ? `<h2>${esc(APP_COPY[variant][0])}</h2><p>${esc(APP_COPY[variant][1])}</p><p><a href="${site.app.playUrl}">Get the GrowWWW app on Google Play</a> | <a href="${site.app.page}">About the GrowWWW app</a></p>`
  : "";
const appVariant = (path, page) =>
  path === "/" ? "default"
  : path === "/services/algo-trading" || page.serviceBase === "/services/algo-trading" ? "algo"
  : ["/services/software-solutions", "/services/mobile-app-development"].includes(path) || ["/services/software-solutions", "/services/mobile-app-development"].includes(page.serviceBase) ? "software"
  : null;
function appSchema(path, page) {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: site.app.name,
    operatingSystem: site.app.os,
    applicationCategory: "BusinessApplication",
    url: site.origin + path,
    installUrl: site.app.playUrl,
    downloadUrl: site.app.playUrl,
    description: page.description,
    image: site.origin + "/images/app/app-home.webp",
    screenshot: ["app-home", "app-algo", "app-services"].map((n) => `${site.origin}/images/app/${n}.webp`),
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    publisher: { "@id": site.organization["@id"] },
  };
}
const faqHtml = (list) => `<h2>Frequently asked questions</h2>${list.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`;

function head({ path, title, description, noindex, keywords, image }) {
  const url = path ? site.origin + (path === "/" ? "/" : path) : null;
  const img = image || site.origin + site.shareImage;
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    keywords ? `<meta name="keywords" content="${esc(keywords)}" />` : "",
    site.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(site.googleSiteVerification)}" />` : "",
    `<meta name="robots" content="${noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"}" />`,
    url && !noindex ? `<link rel="canonical" href="${url}" />` : "",
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    url ? `<meta property="og:url" content="${url}" />` : "",
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
  ]
    .filter(Boolean)
    .map((l) => "    " + l)
    .join("\n");
}

function body({ h1, intro, extra = "" }) {
  const nav = NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join(" | ");
  const services = SERVICE_LINKS.map(([href, p]) => `<li><a href="${href}">${esc(p.h1)}</a> - ${esc(p.intro)}</li>`).join("");
  return `<div id="root"><div class="seo-shell"><div class="seo-bar" aria-hidden="true"></div><header><nav>${nav}</nav></header><main><h1>${esc(h1)}</h1><p>${esc(intro)}</p>${extra}<h2>Our services</h2><ul>${services}</ul></main><footer><p>${esc(site.name)} | <a href="mailto:${site.email}">${site.email}</a> | <a href="tel:${site.phone.replace(/\s/g, "")}">${esc(site.phone)}</a> | ${esc(site.locationLabel)}</p></footer></div></div>`;
}

function render({ path, page, noindex = false, schemas = [], extra = "" }) {
  // Drop SEO tags from the base template so each page has exactly one set.
  let html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, "")
    .replace(/<meta\s+(name|property)="(description|keywords|robots|google-site-verification|og:[^"]+|twitter:[^"]+)"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "")
    .replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi, "");
  const scripts = [ld(site.organization), ...schemas.map((s) => ld(s, true))].map((s) => "    " + s).join("\n");
  html = html.replace(/<\/head>/i, `${head({ path, title: page.title, description: page.description, noindex, keywords: page.keywords, image: page.image })}\n${scripts}\n  </head>`);
  // Safe to run twice: replaces whatever is inside the root element.
  html = html.replace(/<div id="root">[\s\S]*<\/div>(\s*<\/body>)/i, (_, end) => body({ h1: page.h1, intro: page.intro, extra }) + end);
  return html;
}

const write = (file, html) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log("  seo:", file.replace(DIST + "/", "dist/"));
};

console.log("Prerendering SEO pages...");
const extraUrls = [];
for (const [path, page] of Object.entries(pages)) {
  if (page.topic === "app" && !site.app?.live) continue; // published once the app is approved on Google Play
  const schemas = [];
  let extra = "";
  if (page.service) schemas.push(serviceSchema(path, page));
  if (page.included) extra += `<h2>What's included</h2><ul>${page.included.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  if (page.figure) extra += figureHtml(page.figure);
  if (page.sections) extra += page.sections.map(sectionHtml).join("");
  if (page.topic) schemas.push(...topicSchemas(path, page));
  // Quick answers in the body count as FAQs too, so Google and AI tools can match them to the question.
  const qaFaqs = (page.sections || []).flatMap((sec) => (sec.qa || []).map((x) => ({ q: x.q, a: plain(x.a) })));
  if (page.faqs || qaFaqs.length) {
    schemas.push(faqLd([...qaFaqs, ...(page.faqs || [])]));
    if (page.faqs) extra += faqHtml(page.faqs);
  }
  if (page.city) {
    // City + service pages carry their own FAQs (above); the web design city pages use the general city FAQs.
    const list = page.serviceBase ? [] : cityFaqs(page.city);
    // Cities without an office ("remote") only get the Service schema above - no local address is claimed.
    if (!page.remote) schemas.push({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${site.origin}${path}#office`,
      name: `GrowWWW ${page.city}`,
      parentOrganization: { "@id": site.organization["@id"] },
      url: site.origin + path,
      telephone: site.organization.telephone,
      image: site.origin + site.shareImage,
      priceRange: "₹₹",
      // The staffed office's street address matches the Google Business Profile exactly.
      address: (() => {
        const o = site.offices.find((x) => x.city === page.city);
        return o?.streetAddress
          ? { "@type": "PostalAddress", streetAddress: o.streetAddress, addressLocality: o.locality, addressRegion: o.region, postalCode: o.postalCode, addressCountry: "IN" }
          : { "@type": "PostalAddress", addressLocality: page.city, addressCountry: "IN" };
      })(),
      ...(site.offices.find((x) => x.city === page.city)?.mapsUrl ? { hasMap: site.offices.find((x) => x.city === page.city).mapsUrl } : {}),
      areaServed: [{ "@type": "City", name: page.city }, ...page.areas.map((a) => ({ "@type": "Place", name: `${a}, ${page.city}` }))],
    });
    if (list.length) schemas.push(faqLd(list));
    const officeAddr = !page.remote && site.offices.find((x) => x.city === page.city)?.address;
    if (officeAddr) extra += `<p>Office: GrowWWW, ${esc(officeAddr)}. Phone: ${esc(site.phone)}.</p>`;
    const areaLink = (a) => (site.areaPages?.[a] ? `<a href="${site.areaPages[a]}">${esc(a)}</a>` : esc(a));
    extra += `<h2>Areas we serve in ${esc(page.city)}</h2><p>${page.areas.map(areaLink).join(", ")}</p><h2>${page.serviceBase ? "Who we help" : "Industries"}</h2><ul>${page.industries.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>${faqHtml(list)}`;
    // Algo city pages: the same platform links as the algo service page.
    const platforms = pages[page.serviceBase]?.sections?.find((s) => s.links && s.h2.includes("platform"));
    if (platforms) extra += sectionHtml({ ...platforms, h2: `Algo development by platform for ${page.city} traders` });
  }
  if (path.startsWith("/services/")) {
    const cities = Object.entries(pages).filter(([, p]) => p.serviceBase === path && p.city && !p.topic);
    if (cities.length) extra += `<h2>${esc(page.h1)} by city</h2><ul>${cities.map(([u, p]) => `<li><a href="${u}">${esc(p.h1)}</a></li>`).join("")}</ul>`;
  }
  if (path === "/services/software-solutions" || path === "/services/mobile-app-development") {
    const ind = ["/car-dealer-app-development", "/bus-booking-app-development", "/jewellery-app-development"].filter((r) => pages[r]);
    extra += `<h2>Ready-made apps for your industry</h2><p>Working demo apps we brand with your name and logo, then publish on Google Play and the App Store for you.</p><ul>${ind.map((r) => `<li><a href="${r}">${esc(pages[r].h1)}</a></li>`).join("")}</ul>`;
  }
  // Free strategy check offer on every algo page (mirrors AlgoOffer.tsx).
  if (path === "/services/algo-trading" || page.serviceBase === "/services/algo-trading") {
    const algoLinks = Object.entries(pages).filter(([u, p]) => u.startsWith("/algo-trading/") && p.topic === "platform" && u !== path).slice(0, 40);
    extra += `<h2>Free strategy check</h2><p>Send us your trading rules. We'll tell you if they can be automated on your broker, what it would take and a fixed price, at no cost. Custom algo bots from ₹60,000; final price in a fixed written quote.</p><ol><li>Share your rules</li><li>Backtest</li><li>Paper trade</li><li>Go live</li></ol><h3>Brokers and platforms we automate</h3><ul>${algoLinks.map(([u, p]) => `<li><a href="${u}">${esc(p.h1)}</a></li>`).join("")}</ul>`;
  }
  const av = appVariant(path, page);
  if (av) extra += appHtml(av);
  if (page.topic === "app" && site.app) {
    schemas.push(appSchema(path, page));
    extra = `<p><a href="${site.app.playUrl}">Get the GrowWWW app on Google Play</a> (free, Android 8.0 or newer)</p>` + extra;
  }
  if (page.related) {
    extra += `<h2>Related</h2><ul>${page.related.filter((r) => pages[r]).map((r) => `<li><a href="${r}">${esc(pages[r].h1)}</a></li>`).join("")}</ul>`;
  }
  if (path === "/") {
    // Links to the international pages, in the page body.
    const intl = pages["/international"]?.sections?.[0];
    if (intl) extra += sectionHtml({ ...intl, h2: "Working with clients outside India", intro: "We build software, AI automation and algo trading tools for businesses in the USA, UK, Europe, Australia and New Zealand." });
    schemas.push(faqLd(faqs));
    extra += faqHtml(faqs);
  }
  const file = path === "/" ? join(DIST, "index.html") : join(DIST, path.slice(1) + ".html");
  write(file, render({ path, page, schemas, extra }));
}

// Portfolio case studies and products from Supabase
const projects = await fetchRows("portfolio_projects", "select=*&is_published=eq.true&order=display_order");
for (const p of projects) {
  const path = `/portfolio/${p.slug}`;
  const desc = (p.summary || p.challenge || `${(p.services || []).join(", ")} for ${p.client_name} by GrowWWW.`).slice(0, 155);
  const extra = [
    ["The issue", p.challenge],
    ["What we fixed", p.solution],
    ["The result", p.result],
  ]
    .filter(([, t]) => t)
    .map(([h, t]) => `<h2>${h}</h2><p>${esc(t)}</p>`)
    .join("");
  write(
    join(DIST, path.slice(1) + ".html"),
    render({
      path,
      page: { title: `${p.title} - ${p.client_name} | GrowWWW Case Study`, description: desc, h1: p.title, intro: p.summary || "", image: p.cover_url || undefined },
      schemas: [{ "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: desc, image: p.cover_url || undefined, url: site.origin + path, creator: { "@id": site.organization["@id"] } }],
      extra,
    })
  );
  extraUrls.push({ path, priority: 0.7, lastmod: (p.updated_at || "").slice(0, 10) });
}
const products = await fetchRows("products", "select=*&is_active=eq.true&order=display_order");
for (const p of products) {
  const path = `/products/${p.slug}`;
  const desc = (p.short_description || p.description || `${p.name} by GrowWWW`).slice(0, 155);
  // The product's own data goes into the page, so it shows even if the browser (or Google's
  // renderer) can't reach Supabase. Without it, a failed request looked like "Product not found".
  const data = JSON.stringify({ slug: p.slug, name: p.name, short_description: p.short_description, description: p.description, video_url: p.video_url, thumbnail_url: p.thumbnail_url, cta_url: p.cta_url, price_label: p.price_label }).replace(/</g, "\\u003c");
  write(
    join(DIST, path.slice(1) + ".html"),
    render({
      path,
      page: { title: `${p.name.trim()} | GrowWWW`, description: desc, h1: p.name, intro: p.description || desc, image: p.thumbnail_url || undefined },
      schemas: [{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: p.name, description: desc, applicationCategory: "BusinessApplication", url: site.origin + path, publisher: { "@id": site.organization["@id"] } }],
    }).replace(/<\/head>/i, `<script id="product-data" type="application/json">${data}</script>\n  </head>`)
  );
  extraUrls.push({ path, priority: 0.6, lastmod: (p.updated_at || "").slice(0, 10) });
}

// Algo update posts (written in admin, table public.posts): one page each, a list page and a
// public list file (/data/posts.json) for the site's list when *.supabase.co can't be reached.
const posts = await fetchRows("posts", "select=*&is_published=eq.true&order=published_at.desc");
const postFile = (p) => SB_URL && p.cover_url && !/^https?:/.test(p.cover_url) ? `${SB_URL}/storage/v1/object/public/posts/${p.cover_url}` : p.cover_url || undefined;
for (const p of posts) {
  const path = `/algo-updates/${p.slug}`;
  const image = postFile(p);
  const data = JSON.stringify(p).replace(/</g, "\\u003c");
  const extra =
    (image ? `<figure><img src="${esc(image)}" alt="" width="1200" height="675" /></figure>` : "") +
    `<p><time datetime="${esc(p.published_at)}">${esc((p.published_at || "").slice(0, 10))}</time> · GrowWWW algo team</p>` +
    mdToHtml(p.body) +
    `<p>General information, not investment, legal or tax advice. Trading involves risk.</p>` +
    `<h2>Automate your strategy</h2><p>Send us your trading rules for a free strategy check. Custom algo bots from ₹60,000. <a href="/contact">Get a free strategy check</a> | <a href="/algo-updates">All algo updates</a> | <a href="/tools">Free trading tools</a></p>`;
  write(
    join(DIST, path.slice(1) + ".html"),
    render({
      path,
      page: { title: p.seo_title || `${p.title} | GrowWWW`, description: (p.excerpt || "").slice(0, 160), h1: p.title, intro: p.excerpt || "", image, keywords: (p.tags || []).join(", ") },
      schemas: [
        { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.excerpt, url: site.origin + path, mainEntityOfPage: site.origin + path, image, datePublished: p.published_at, dateModified: p.updated_at, author: { "@id": site.organization["@id"] }, publisher: { "@id": site.organization["@id"] }, keywords: (p.tags || []).join(", ") },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.origin + "/" },
          { "@type": "ListItem", position: 2, name: "Algo updates", item: site.origin + "/algo-updates" },
          { "@type": "ListItem", position: 3, name: p.title, item: site.origin + path },
        ] },
      ],
      extra,
    }).replace(/<\/head>/i, `<script id="post-data" type="application/json">${data}</script>\n  </head>`)
  );
  extraUrls.push({ path, priority: 0.7, lastmod: (p.updated_at || "").slice(0, 10) });
}
if (pages["/algo-updates"]) {
  const list = posts.map((p) => `<li><a href="/algo-updates/${p.slug}">${esc(p.title)}</a> - ${esc((p.published_at || "").slice(0, 10))}<br />${esc(p.excerpt)}</li>`).join("");
  write(
    join(DIST, "algo-updates.html"),
    render({ path: "/algo-updates", page: pages["/algo-updates"], extra: list ? `<h2>Latest posts</h2><ul>${list}</ul>` : "" })
  );
}
mkdirSync(join(DIST, "data"), { recursive: true });
writeFileSync(join(DIST, "data", "posts.json"), JSON.stringify(posts.map(({ body, ...rest }) => ({ ...rest, cover_url: postFile(rest) || null }))));

// Shell for dynamic routes such as /products/<slug>. The page sets its own tags at runtime.
write(
  join(DIST, "_spa.html"),
  render({ path: null, page: { ...pages["/products"], h1: "GrowWWW", intro: pages["/"].intro } })
);

// Real 404 page (served with status 404 by public/.htaccess).
write(
  join(DIST, "404.html"),
  render({
    path: null,
    noindex: true,
    page: {
      title: "Page not found | GrowWWW",
      description: "This page doesn't exist. Visit GrowWWW for websites, apps, automation and digital marketing.",
      h1: "Page not found",
      intro: "The page you're looking for doesn't exist.",
    },
  })
);

const today = new Date().toISOString().slice(0, 10);
const urls = [
  ...Object.entries(pages).filter(([, p]) => p.topic !== "app" || site.app?.live).map(([path, p]) => ({ path, priority: p.priority ?? 0.7, lastmod: today })),
  ...extraUrls,
]
  .map(
    ({ path, priority, lastmod }) =>
      `  <url>\n    <loc>${site.origin}${path === "/" ? "/" : path}</loc>\n    <lastmod>${lastmod || today}</lastmod>\n    <priority>${Number(priority).toFixed(1)}</priority>\n  </url>`
  )
  .join("\n");
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
console.log("  seo: dist/sitemap.xml");
console.log("Done.");
