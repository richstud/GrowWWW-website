import "@fontsource-variable/bodoni-moda";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/500.css";
import "@fontsource/hanken-grotesk/600.css";
import "./styles.css";
import { App as CapApp } from "@capacitor/app";
import {
  ALGO_PLATFORMS, ALGO_STEPS, APPS, BUDGETS, CONTACT, DEMOS, FORM_SERVICES, OFFICES, PROCESS, SERVICES, SOCIALS, SUPABASE,
} from "./data";
import { activeNotices, feedData, loadSavedFeed, refreshFeed } from "./feed";
import { checkUpdate, startPush } from "./push";
import { ICONS } from "./icons";
import { burst, candleChart, carousel, counters, particles, reveal, ripples, rotateWords, stopAll, tap } from "./fx";

type Project = { title: string; slug: string; industry: string | null; location: string | null; summary: string | null; cover_url: string | null; logo_url: string | null };
type Product = { name: string; slug: string; short_description: string | null; thumbnail_url: string | null; price_label: string | null };

const view = document.getElementById("view")!;
const tabs = document.getElementById("tabs")!;
const TAB_ORDER = ["home", "services", "algo", "work", "contact"];

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const safeUrl = (u: string | null | undefined) => (u && /^https:\/\//i.test(u) ? u : "");
const site = (path: string) => CONTACT.site + path;
const ext = (href: string) => `href="${href}" target="_blank" rel="noopener"`;

const SERVICE_ICON: Record<string, string> = { web: ICONS.globe, apps: ICONS.phone, automation: ICONS.bot, marketing: ICONS.megaphone, algo: ICONS.chart };
const playUrl = (id: string) => `https://play.google.com/store/apps/details?id=${encodeURIComponent(id)}`;

// ---------- live data from the website's database ----------
async function fetchTable<T>(table: string, query: string): Promise<T[] | null> {
  const cacheKey = "cache:" + table;
  try {
    const res = await fetch(`${SUPABASE.url}/rest/v1/${table}?${query}`, { headers: { apikey: SUPABASE.key, Authorization: `Bearer ${SUPABASE.key}` } });
    if (!res.ok) throw new Error(String(res.status));
    const rows = (await res.json()) as T[];
    try { localStorage.setItem(cacheKey, JSON.stringify(rows)); } catch { /* ignore */ }
    return rows;
  } catch {
    // Database unreachable (some mobile networks block it): use the last copy, then the website's feed.
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
      if (cached) return cached;
    } catch { /* ignore */ }
    return (feedData[table as keyof typeof feedData] as T[] | null) ?? null;
  }
}
const loadProjects = () => fetchTable<Project>("portfolio_projects", "select=title,slug,industry,location,summary,cover_url,logo_url&is_published=eq.true&order=is_featured.desc,display_order.asc");
const loadProducts = () => fetchTable<Product>("products", "select=name,slug,short_description,thumbnail_url,price_label&is_active=eq.true&order=display_order.asc");

// ---------- shared pieces ----------
const contactBar = () => `
  <div class="quick">
    <a class="quick-btn" href="${CONTACT.phoneHref}">${ICONS.call}<span>Call</span></a>
    <a class="quick-btn wa" ${ext(CONTACT.whatsapp)}>${ICONS.whatsapp}<span>WhatsApp</span></a>
    <a class="quick-btn" href="mailto:${CONTACT.email}">${ICONS.mail}<span>Email</span></a>
  </div>`;

const quoteHref = (service: string) => `#/contact?service=${encodeURIComponent(service)}`;

const marquee = (items: string[], reverse = false) => `
  <div class="marquee${reverse ? " rev" : ""}" aria-hidden="true">
    <div class="mq-track">${[...items, ...items].map((t) => `<span>${esc(t)}<i>✦</i></span>`).join("")}</div>
  </div>`;

const bento = () => `
  <div class="bento">
    ${SERVICES.map((s, i) => `
      <a class="svc rv${i === 0 ? " wide" : ""}" style="--d:${i * 0.06}s" href="#/service/${s.id}">
        <span class="svc-ic">${SERVICE_ICON[s.id]}</span>
        <span class="item-title">${esc(s.name)}</span>
        <span class="item-text">${esc(s.short)}</span>
        <span class="svc-go">${ICONS.arrow}</span>
      </a>`).join("")}
  </div>`;

const playRow = (withNext: boolean) => `
  <div class="play-row">
    ${APPS.filter((a) => a.id !== "in.growwww.app").map((a, i) => `<a class="play" ${ext(playUrl(a.id))} style="--h:${(i * 67 + 200) % 360}">${
      safeUrl(a.icon) ? `<img class="play-ic img" src="${esc(safeUrl(a.icon))}=s128-rw" alt="" width="52" height="52" loading="lazy" />` : `<span class="play-ic">${esc(a.name[0])}</span>`
    }<b>${esc(a.name.split(":")[0])}</b><small>${esc(a.kind)}</small></a>`).join("")}
    ${withNext ? `<a class="play next" href="${quoteHref("Mobile app (Android / iOS)")}"><span class="play-ic">+</span><b>Your app</b><small>Next on the Play Store</small></a>` : ""}
  </div>`;

// ---------- showcase scenes ----------
const scenes = `
  <div class="showcase" id="showcase">
    <div class="sc-tabs">
      <button class="sc-tab">Websites</button><button class="sc-tab">Apps</button><button class="sc-tab">AI agents</button><button class="sc-tab">Marketing</button>
    </div>
    <div class="sc-stage">
      <div class="slide s-web">
        <div class="browser">
          <div class="bar"><i></i><i></i><i></i><span>lucknowbakers.in</span></div>
          <div class="b-body">
            <div class="b-copy"><b>Fresh cakes, delivered today.</b><small>Order before 2 PM for same-day delivery.</small><em class="pulse">Order now</em></div>
            <div class="b-img"></div>
          </div>
          <div class="b-row">${["Truffle", "Red velvet", "Gift box"].map((n, i) => `<div style="--d:${0.3 + i * 0.12}s"><span style="--h:${[28, 350, 42][i]}"></span>${n}<b>₹${[650, 720, 950][i]}</b></div>`).join("")}</div>
        </div>
      </div>
      <div class="slide s-app">
        <div class="phone">
          <div class="notch"></div>
          <div class="app-top"><div class="app-ic">F</div><div><b>FreshKart</b><small>Groceries in 30 min</small></div></div>
          <div class="app-stats"><span><b>4.7 ★</b>2K reviews</span><span><b>10K+</b>Downloads</span></div>
          <div class="install"><i></i><span>Installing</span></div>
          <div class="shots"><span></span><span></span><span></span></div>
        </div>
      </div>
      <div class="slide s-ai">
        <div class="chat">
          <p class="msg in" style="--d:.2s">Hi, do you make websites for clinics?</p>
          <p class="msg typing" style="--d:.8s"><i></i><i></i><i></i></p>
          <p class="msg out" style="--d:1.5s">Yes! Clinic sites with online booking. Shall I book a free call for tomorrow, 11 AM?</p>
          <p class="msg in" style="--d:2.4s">Yes please 👍</p>
          <p class="msg sys" style="--d:3s">${ICONS.check} Meeting booked · CRM updated</p>
        </div>
      </div>
      <div class="slide s-mkt">
        <div class="rank">
          <div class="rank-head"><span>Google position</span><b class="pos">#1</b></div>
          <div class="bars">${[18, 26, 34, 46, 58, 72, 90].map((v, i) => `<i style="--v:${v}%;--d:${i * 0.12}s"></i>`).join("")}</div>
          <div class="rank-foot"><span>Enquiries from Google</span><b>Growing every month</b></div>
        </div>
      </div>
    </div>
    <div class="dots"><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i></div>
    <p class="sc-note">Example designs for illustration.</p>
  </div>`;

const noticeStrip = () => {
  const n = activeNotices();
  return n.length ? `<div class="notices rv">${n.map((x) => `<a class="notice" ${ext(site(x.href || "/"))}>${ICONS.spark}<span>${esc(x.text)}</span></a>`).join("")}</div>` : "";
};

const demoList = () => DEMOS.length ? `
  <section class="rv"><h2>Demo apps we can show you</h2>
    <p class="muted">Ready-made bases we customise with your name, logo and features.</p>
    ${DEMOS.map((d) => `<a class="item" href="${quoteHref("Mobile app (Android / iOS)")}"><span class="item-title">${esc(d.name)}</span><span class="item-text">${esc(d.text)}</span></a>`).join("")}
  </section>` : "";

// ---------- screens ----------
function home() {
  return `
  <header class="hero">
    <canvas class="sky" id="sky"></canvas>
    <div class="hero-in">
      <div class="logo-wrap rise"><span class="ring"></span><img src="./logo.png" alt="GrowWWW" width="92" height="92" /></div>
      <p class="since rise" style="--d:.08s"><span class="live-dot"></span>Since 2015 · Mumbai · Navi Mumbai · Lucknow</p>
      <h1 class="rise" style="--d:.16s">We build <span class="rot" id="rot">websites</span> that grow your business</h1>
      <p class="lede rise" style="--d:.3s">Design, development and marketing for businesses across India and abroad.</p>
      <div class="row rise" style="--d:.42s">
        <a class="btn shine" href="#/contact">Start a project ${ICONS.arrow}</a>
        <a class="btn ghost" href="#/services">Our services</a>
      </div>
    </div>
  </header>

  ${noticeStrip()}

  <div class="stats rv">
    <div><b data-count="11">0</b><span>years building</span></div>
    <div><b data-count="8">0</b><span>algo platforms</span></div>
    <div><b data-count="3">0</b><span>cities</span></div>
    <div><b><span data-count="24">0</span>h</b><span>reply time</span></div>
  </div>

  ${marquee(["Websites", "Android & iOS apps", "AI agents", "Automation", "SEO", "Google Ads", "Algo trading", "CRM software"])}

  <section class="rv"><h2>See what we build</h2>${scenes}</section>

  <a class="offer rv" href="${quoteHref("Free website & Google audit")}">
    <span class="offer-glow"></span>
    <span class="tag">${ICONS.spark} Free</span>
    <strong>Website & Google audit</strong>
    <span class="offer-text">Speed, Google ranking and Business Profile checked, with a short list of what to fix first.</span>
    <em>Request my audit ${ICONS.arrow}</em>
  </a>

  <section class="rv"><h2>What we do</h2>${bento()}</section>

  <section class="rv">
    <h2>Live on Google Play</h2>
    <p class="muted">Apps we've built and published under GrowWWW.</p>
    ${playRow(true)}
  </section>

  <section class="rv">
    <h2>How we work</h2>
    <ol class="steps">${PROCESS.map((p, i) => `<li class="rv" style="--d:${i * 0.08}s"><strong>${esc(p.t)}</strong><span>${esc(p.d)}</span></li>`).join("")}</ol>
  </section>

  <section class="rv cta-card">
    <h2>Have a project in mind?</h2>
    <p class="muted">${esc(CONTACT.hours)}. We reply within one working day.</p>
    ${contactBar()}
  </section>`;
}

function servicesView() {
  return `
  <header class="page-head rise"><h1>Services</h1><p class="lede">Pick one, or combine them. Every project is quoted in writing with milestone payments.</p></header>
  ${bento()}
  ${marquee(["React", "Flutter", "Node.js", "Python", "Supabase", "WordPress", "Shopify", "n8n", "OpenAI", "Google Ads"], true)}
  <section class="rv cta-card">
    <h2>Clients abroad</h2>
    <p>US, UK, Europe, Australia and New Zealand: calls in your working hours, written scope and milestone payments.</p>
    <a class="link" ${ext(site("/international"))}>International clients ${ICONS.arrow}</a>
  </section>`;
}

function serviceView(id: string) {
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return notFound();
  return `
  <header class="page-head svc-hero rise">
    <a class="back" href="#/services">${ICONS.back} Services</a>
    <span class="svc-ic big">${SERVICE_ICON[s.id]}</span>
    <h1>${esc(s.name)}</h1>
    <p class="lede">${esc(s.intro)}</p>
  </header>
  <ul class="ticks">${s.items.map((t, i) => `<li class="rv" style="--d:${i * 0.07}s">${ICONS.check}<span>${esc(t)}</span></li>`).join("")}</ul>
  ${s.id === "algo" ? `<a class="link" href="#/algo">See the live demo and platforms ${ICONS.arrow}</a>` : ""}
  <div class="row"><a class="btn shine" href="${quoteHref(s.formService)}">Get a free quote ${ICONS.arrow}</a><a class="btn ghost" ${ext(site(s.link))}>Read more</a></div>`;
}

function algoView() {
  return `
  <header class="page-head rise">
    <h1>Algo trading software</h1>
    <p class="lede">Your strategy coded exactly as you trade it, tested first, and run with hard limits.</p>
  </header>

  <div class="terminal rise" style="--d:.15s">
    <div class="t-head">
      <span class="live"><i></i>LIVE DEMO</span>
      <span class="t-sym">NIFTY · 1m</span>
      <span class="t-price" id="t-price">24,850.0</span>
    </div>
    <canvas id="chart" class="t-chart"></canvas>
    <div class="t-pnl"><span>Day P&amp;L (demo)</span><b id="t-pnl">₹0</b></div>
    <ul class="t-log" id="t-log"></ul>
    <p class="t-note">Simulated data to show how a bot behaves. Not a real account or a trading tip.</p>
  </div>

  ${marquee(["Zerodha", "TradingView", "Dhan", "Upstox", "Angel One", "Amibroker", "MT5", "Interactive Brokers", "Pine Script", "Python"])}

  <section class="rv">
    <h2>Platforms</h2>
    <div class="list">
      ${ALGO_PLATFORMS.map((p, i) => `
        <a class="item rv" style="--d:${i * 0.04}s" ${ext(site(p.link))}>
          <span class="item-title">${esc(p.name)}</span>
          <span class="item-text">${esc(p.text)}</span>
        </a>`).join("")}
    </div>
  </section>

  <section class="rv">
    <h2>From idea to live</h2>
    <ol class="steps">${ALGO_STEPS.map((p, i) => `<li class="rv" style="--d:${i * 0.08}s"><strong>${esc(p.t)}</strong><span>${esc(p.d)}</span></li>`).join("")}</ol>
  </section>

  <section class="note rv">
    <p>We build software to your instructions; we don't give trading tips or manage money. For your own account below 10 orders a second you need a static IP but no exchange registration. Trading involves risk of loss.</p>
  </section>
  <div class="row"><a class="btn shine" href="${quoteHref("Algo trading software")}">Discuss my strategy ${ICONS.arrow}</a></div>`;
}

function startAlgo() {
  const canvas = document.getElementById("chart") as HTMLCanvasElement | null;
  if (!canvas) return;
  const log = document.getElementById("t-log")!;
  candleChart(canvas, (msg, kind) => {
    const li = document.createElement("li");
    li.className = "t-" + kind;
    const t = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    li.innerHTML = `<time>${t}</time>${esc(msg)}`;
    log.prepend(li);
    while (log.children.length > 4) log.lastElementChild!.remove();
  }, document.getElementById("t-pnl")!, document.getElementById("t-price")!);
}

const projectCard = (p: Project, i: number) => {
  const cover = safeUrl(p.cover_url) || safeUrl(p.logo_url);
  const meta = [p.industry, p.location].filter(Boolean).map(esc).join(" · ");
  return `<a class="card rv" style="--d:${i * 0.06}s" ${ext(site("/portfolio/" + encodeURIComponent(p.slug)))}>
    ${cover ? `<img src="${esc(cover)}" alt="" loading="lazy" />` : ""}
    <span class="card-body"><span class="item-title">${esc(p.title)}</span>${meta ? `<span class="meta">${meta}</span>` : ""}${p.summary ? `<span class="item-text">${esc(p.summary)}</span>` : ""}</span></a>`;
};
const productCard = (p: Product, i: number) => {
  const img = safeUrl(p.thumbnail_url);
  return `<a class="card prod rv" style="--d:${i * 0.06}s" ${ext(site("/products/" + encodeURIComponent(p.slug)))}>
    ${img ? `<img src="${esc(img)}" alt="" loading="lazy" />` : ""}
    <span class="card-body"><span class="prod-ic">${ICONS.spark}</span><span class="item-title">${esc(p.name)}</span>${p.price_label ? `<span class="meta">${esc(p.price_label)}</span>` : ""}${p.short_description ? `<span class="item-text">${esc(p.short_description)}</span>` : ""}<span class="svc-go">${ICONS.arrow}</span></span></a>`;
};

function workView() {
  return `
  <header class="page-head rise"><h1>Our work</h1><p class="lede">Products you can use today, apps on the Play Store and projects for clients.</p></header>
  <section id="w-products"><h2>Products</h2><div class="skeleton"></div><div class="skeleton"></div></section>
  <section class="rv"><h2>Live on Google Play</h2>${playRow(false)}</section>
  ${demoList()}
  <section id="w-projects"></section>
  <section class="rv cta-card">
    <h2>Want something like this?</h2>
    <a class="btn shine" href="#/contact">Start a project ${ICONS.arrow}</a>
  </section>`;
}

async function fillWork() {
  const [projects, products] = await Promise.all([loadProjects(), loadProducts()]);
  const a = document.getElementById("w-products");
  const b = document.getElementById("w-projects");
  if (a) a.innerHTML = `<h2>Products</h2>${products?.length ? products.map(productCard).join("") : `<p class="muted">Couldn't load right now. Check your connection, or see <a ${ext(site("/products"))}>growwww.in</a>.</p>`}`;
  if (b) b.innerHTML = projects?.length ? `<h2>Client projects</h2>${projects.map(projectCard).join("")}` : "";
  reveal(view);
}

function contactView(preset: string) {
  const services = preset && !FORM_SERVICES.includes(preset) ? [preset, ...FORM_SERVICES] : FORM_SERVICES;
  return `
  <header class="page-head rise">
    <h1>Start a project</h1>
    <p class="lede">Tell us what you need. A real person replies within one working day.</p>
  </header>
  <form id="enq" novalidate class="rise" style="--d:.12s">
    <div class="fl"><input id="f-name" name="name" autocomplete="name" maxlength="120" placeholder=" " /><label for="f-name">Your name</label></div>
    <div class="fl"><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" placeholder=" " /><label for="f-phone">Phone or WhatsApp</label></div>
    <div class="fl"><input id="f-email" name="email" type="email" inputmode="email" autocomplete="email" maxlength="200" placeholder=" " /><label for="f-email">Email</label></div>
    <div class="fl"><input id="f-co" name="company" autocomplete="organization" maxlength="150" placeholder=" " /><label for="f-co">Company (optional)</label></div>
    <p class="pick-label">What do you need?</p>
    <div class="pills">
      ${services.map((s) => `<button type="button" class="pill${s === preset ? " on" : ""}" data-v="${esc(s)}">${esc(s)}</button>`).join("")}
    </div>
    <input type="hidden" name="service" value="${esc(preset)}" />
    <div class="fl sel"><select id="f-budget" name="budget">${BUDGETS.map((b) => `<option>${esc(b)}</option>`).join("")}</select><label for="f-budget">Budget</label></div>
    <div class="fl"><textarea id="f-msg" name="message" rows="4" maxlength="4000" placeholder=" "></textarea><label for="f-msg">Project details</label></div>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
    <p class="form-error" role="alert" hidden></p>
    <button class="btn wide shine" type="submit"><span class="btn-label">Send enquiry</span> ${ICONS.arrow}</button>
    <p class="fine">By sending this you agree that GrowWWW may contact you about your enquiry. <a ${ext(site("/privacy.html"))}>Privacy policy</a>.</p>
  </form>

  <section class="rv">
    <h2>Or reach us directly</h2>
    ${contactBar()}
    <p class="muted">${esc(CONTACT.phone)} · ${esc(CONTACT.email)}<br />${esc(CONTACT.hours)}</p>
  </section>

  <section class="rv">
    <h2>Offices</h2>
    <div class="list">
      ${OFFICES.map((o) => o.map
        ? `<a class="item office" ${ext(o.map)}>${ICONS.pin}<span><span class="item-title">${esc(o.city)}</span><span class="item-text">${esc(o.line)}</span><span class="meta">Open in Google Maps</span></span></a>`
        : `<div class="item office">${ICONS.pin}<span><span class="item-title">${esc(o.city)}</span><span class="item-text">${esc(o.line)}</span></span></div>`).join("")}
    </div>
  </section>

  <section class="rv">
    <h2>Follow GrowWWW</h2>
    <div class="row">${SOCIALS.map((s) => `<a class="chip" ${ext(s.href)}>${s.label}</a>`).join("")}</div>
    <a class="link" ${ext(CONTACT.reviewUrl)}>${ICONS.star} Worked with us? Leave a Google review</a>
  </section>`;
}

function wireForm() {
  const form = document.getElementById("enq") as HTMLFormElement | null;
  if (!form) return;
  const openedAt = Date.now();
  const err = form.querySelector(".form-error") as HTMLElement;
  const btn = form.querySelector("button[type=submit]") as HTMLButtonElement;
  const label = btn.querySelector(".btn-label") as HTMLElement;
  const hidden = form.querySelector("input[name=service]") as HTMLInputElement;
  form.querySelectorAll<HTMLButtonElement>(".pill").forEach((p) => p.addEventListener("click", () => {
    tap();
    form.querySelectorAll(".pill").forEach((x) => x.classList.remove("on"));
    p.classList.add("on");
    hidden.value = p.dataset.v || "";
  }));
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const show = (m: string) => { err.textContent = m; err.hidden = false; form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake"); tap("medium"); };
    err.hidden = true;
    if (!data.name?.trim()) return show("Please enter your name.");
    if (!data.phone?.trim() && !data.email?.trim()) return show("Please add a phone number or email so we can reply.");
    btn.disabled = true; btn.classList.add("loading"); label.textContent = "Sending";
    try {
      const res = await fetch(`${SUPABASE.url}/functions/v1/submit-enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: SUPABASE.key, Authorization: `Bearer ${SUPABASE.key}` },
        body: JSON.stringify({ ...data, source_page: "Android app", elapsed_ms: Date.now() - openedAt }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) throw new Error(body.error || "");
      tap("medium");
      view.innerHTML = `
        <div class="done">
          <div class="burst-host" id="burst"><svg class="tick" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-15"/></svg></div>
          <h1>Thank you, ${esc(data.name.trim().split(" ")[0])}</h1>
          <p class="lede">Your enquiry is with our team. We'll reply within one working day. For anything urgent, call or WhatsApp us.</p>
          ${contactBar()}
          <a class="link" href="#/">Back to home ${ICONS.arrow}</a>
        </div>`;
      burst(document.getElementById("burst")!);
    } catch (ex) {
      show((ex as Error).message || "Couldn't send right now. Please check your connection, or call or WhatsApp us.");
      btn.disabled = false; btn.classList.remove("loading"); label.textContent = "Send enquiry";
    }
  });
}

const notFound = () => `<header class="page-head"><h1>Page not found</h1><a class="link" href="#/">Go to home</a></header>`;

// ---------- navigation ----------
function buildTabs() {
  const items: [string, string, string][] = [
    ["home", "Home", ICONS.home], ["services", "Services", ICONS.grid], ["algo", "Algo", ICONS.candles],
    ["work", "Work", ICONS.briefcase], ["contact", "Contact", ICONS.chat],
  ];
  tabs.innerHTML = `<span class="glider"></span>` + items.map(([id, label, ic]) => `<a href="#/${id === "home" ? "" : id}" data-tab="${id}">${ic}<span>${label}</span></a>`).join("");
}

let lastIndex = 0;
function route() {
  stopAll();
  const hash = location.hash.replace(/^#/, "") || "/";
  const [path, qs] = hash.split("?");
  const params = new URLSearchParams(qs || "");
  const parts = path.split("/").filter(Boolean);
  const top = parts[0] || "home";

  let html: string;
  if (top === "home") html = home();
  else if (top === "services") html = servicesView();
  else if (top === "service") html = serviceView(parts[1] || "");
  else if (top === "algo") html = algoView();
  else if (top === "work") html = workView();
  else if (top === "contact") html = contactView(params.get("service") || "");
  else html = notFound();

  const activeTab = top === "service" ? (parts[1] === "algo" ? "algo" : "services") : top;
  const idx = Math.max(0, TAB_ORDER.indexOf(activeTab));
  view.className = "view";
  void view.offsetWidth;
  view.className = "view " + (top === "service" ? "enter-deep" : idx >= lastIndex ? "enter-right" : "enter-left");
  lastIndex = idx;
  view.innerHTML = html;
  window.scrollTo(0, 0);

  tabs.style.setProperty("--i", String(idx));
  document.body.classList.toggle("no-fab", top === "contact");
  tabs.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.tab === activeTab));

  reveal(view);
  counters(view);
  if (top === "home") {
    particles(document.getElementById("sky") as HTMLCanvasElement);
    rotateWords(document.getElementById("rot")!, ["websites", "mobile apps", "AI agents", "trading bots", "Google rankings"]);
    carousel(document.getElementById("showcase")!);
  }
  if (top === "algo") startAlgo();
  if (top === "work") fillWork();
  if (top === "contact") wireForm();
}

// Links that leave the app open in the phone's own apps.
document.addEventListener("click", (e) => {
  const a = (e.target as HTMLElement).closest("a");
  if (!a) return;
  tap();
  const href = a.getAttribute("href") || "";
  if (/^(https?:|tel:|mailto:)/i.test(href) && a.target === "_blank") {
    e.preventDefault();
    window.location.href = href;
  }
});

buildTabs();
ripples();
const fab = document.getElementById("fab") as HTMLAnchorElement;
fab.innerHTML = ICONS.whatsapp;
fab.href = CONTACT.whatsapp;
window.addEventListener("hashchange", route);
loadSavedFeed();
fab.href = CONTACT.whatsapp;
route();
// Newer content from growwww.in: re-draw the current screen, unless the visitor is typing in the form.
refreshFeed(() => {
  fab.href = CONTACT.whatsapp;
  const typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if (!typing) route();
});
startPush();
checkUpdate();

CapApp.addListener("backButton", ({ canGoBack }) => {
  const atHome = !location.hash || location.hash === "#/" || location.hash === "#";
  if (atHome || !canGoBack) CapApp.exitApp();
  else history.back();
}).catch(() => { /* browser */ });
