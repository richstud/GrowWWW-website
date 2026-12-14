import "@fontsource-variable/bodoni-moda";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/500.css";
import "@fontsource/hanken-grotesk/600.css";
import "./styles.css";
import { App as CapApp } from "@capacitor/app";
import {
  ALGO_PLATFORMS, ALGO_STEPS, BUDGETS, CONTACT, FORM_SERVICES, OFFICES, PROCESS, SERVICES, SOCIALS, SUPABASE,
} from "./data";

type Project = { title: string; slug: string; client_name: string | null; industry: string | null; location: string | null; services: string[] | null; summary: string | null; result: string | null; cover_url: string | null; logo_url: string | null; website_url: string | null };
type Product = { name: string; slug: string; short_description: string | null; thumbnail_url: string | null; price_label: string | null; cta_url: string | null };

const view = document.getElementById("view")!;
const tabs = document.getElementById("tabs")!;

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const safeUrl = (u: string | null | undefined) => (u && /^https:\/\//i.test(u) ? u : "");
const site = (path: string) => CONTACT.site + path;

// ---------- live data (portfolio + products from the website's database) ----------
async function fetchTable<T>(table: string, query: string): Promise<T[]> {
  const cacheKey = "cache:" + table;
  try {
    const res = await fetch(`${SUPABASE.url}/rest/v1/${table}?${query}`, {
      headers: { apikey: SUPABASE.key, Authorization: `Bearer ${SUPABASE.key}` },
    });
    if (!res.ok) throw new Error(String(res.status));
    const rows = (await res.json()) as T[];
    try { localStorage.setItem(cacheKey, JSON.stringify(rows)); } catch { /* storage full or blocked */ }
    return rows;
  } catch {
    try { return JSON.parse(localStorage.getItem(cacheKey) || "[]") as T[]; } catch { return []; }
  }
}
const loadProjects = () =>
  fetchTable<Project>("portfolio_projects", "select=title,slug,client_name,industry,location,services,summary,result,cover_url,logo_url,website_url&is_published=eq.true&order=is_featured.desc,display_order.asc");
const loadProducts = () =>
  fetchTable<Product>("products", "select=name,slug,short_description,thumbnail_url,price_label,cta_url&is_active=eq.true&order=display_order.asc");

// ---------- small building blocks ----------
const contactBar = () => `
  <div class="quick">
    <a class="quick-btn" href="${CONTACT.phoneHref}">Call</a>
    <a class="quick-btn" href="${CONTACT.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
    <a class="quick-btn" href="mailto:${CONTACT.email}">Email</a>
  </div>`;

const enquireBtn = (service: string, label = "Get a free quote") =>
  `<a class="btn" href="#/contact?service=${encodeURIComponent(service)}">${label}</a>`;

// ---------- views ----------
function home() {
  return `
  <header class="hero">
    <img class="hero-logo" src="./logo.png" alt="GrowWWW logo" width="88" height="88" />
    <p class="since">Since 2015 · Mumbai · Navi Mumbai · Lucknow</p>
    <h1>Websites, apps and automation that grow your business</h1>
    <p class="lede">We design, build and market the software your business runs on, and we work with clients across India and abroad.</p>
    <div class="row">
      <a class="btn" href="#/contact">Start a project</a>
      <a class="btn ghost" href="#/services">See services</a>
    </div>
  </header>

  <a class="offer" href="#/contact?service=${encodeURIComponent("Free website & Google audit")}">
    <strong>Free website & Google audit</strong>
    <span>We check your site speed, Google ranking and Business Profile, and send you a short list of what to fix first. No obligation.</span>
    <em>Request my audit</em>
  </a>

  <section>
    <h2>What we do</h2>
    <div class="list">
      ${SERVICES.map((s) => `
        <a class="item" href="#/service/${s.id}">
          <span class="item-title">${esc(s.name)}</span>
          <span class="item-text">${esc(s.short)}</span>
        </a>`).join("")}
    </div>
  </section>

  <section>
    <h2>How we work</h2>
    <ol class="steps">
      ${PROCESS.map((p) => `<li><strong>${esc(p.t)}</strong><span>${esc(p.d)}</span></li>`).join("")}
    </ol>
  </section>

  <section id="home-work">
    <h2>Recent work</h2>
    <p class="muted">Loading…</p>
  </section>

  <section>
    <h2>Talk to us</h2>
    <p class="muted">${esc(CONTACT.hours)}. We reply within one working day.</p>
    ${contactBar()}
  </section>`;
}

async function fillHomeWork() {
  const box = document.getElementById("home-work");
  if (!box) return;
  const projects = (await loadProjects()).slice(0, 3);
  if (!document.body.contains(box)) return;
  box.innerHTML = `<h2>Recent work</h2>${projects.length ? projects.map(projectCard).join("") : `<p class="muted">See our portfolio on <a href="${site("/portfolio")}" target="_blank" rel="noopener">growwww.in</a>.</p>`}
    <a class="link" href="#/work">All projects and products</a>`;
}

function servicesView() {
  return `
  <header class="page-head"><h1>Services</h1><p class="lede">Pick what you need. Each one can be quoted on its own or combined.</p></header>
  <div class="list">
    ${SERVICES.map((s) => `
      <a class="item" href="#/service/${s.id}">
        <span class="item-title">${esc(s.name)}</span>
        <span class="item-text">${esc(s.short)}</span>
      </a>`).join("")}
  </div>
  <section>
    <h2>Working with clients abroad</h2>
    <p>We work with businesses in the US, UK, Europe, Australia and New Zealand, with calls in your working hours and milestone payments.</p>
    <a class="link" href="${site("/international")}" target="_blank" rel="noopener">International clients on growwww.in</a>
  </section>`;
}

function serviceView(id: string) {
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return notFound();
  return `
  <header class="page-head">
    <a class="back" href="#/services">Services</a>
    <h1>${esc(s.name)}</h1>
    <p class="lede">${esc(s.intro)}</p>
  </header>
  <ul class="ticks">${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
  ${s.id === "algo" ? `<a class="link" href="#/algo">Platforms we build for</a>` : ""}
  <div class="row">${enquireBtn(s.formService)}<a class="btn ghost" href="${site(s.link)}" target="_blank" rel="noopener">Read more</a></div>`;
}

function algoView() {
  return `
  <header class="page-head">
    <h1>Algo trading software</h1>
    <p class="lede">Your strategy coded exactly as you trade it, tested before a rupee is at risk, and run with hard limits.</p>
  </header>
  <section>
    <h2>Platforms</h2>
    <div class="list">
      ${ALGO_PLATFORMS.map((p) => `
        <a class="item" href="${site(p.link)}" target="_blank" rel="noopener">
          <span class="item-title">${esc(p.name)}</span>
          <span class="item-text">${esc(p.text)}</span>
        </a>`).join("")}
    </div>
  </section>
  <section>
    <h2>From idea to live</h2>
    <ol class="steps">${ALGO_STEPS.map((p) => `<li><strong>${esc(p.t)}</strong><span>${esc(p.d)}</span></li>`).join("")}</ol>
  </section>
  <section class="note">
    <p>We build software to your instructions; we don't give trading tips or manage money. For your own account below 10 orders a second, you need a static IP but no exchange registration. Trading involves risk of loss.</p>
  </section>
  <div class="row">${enquireBtn("Algo trading software", "Discuss my strategy")}</div>`;
}

function projectCard(p: Project) {
  const cover = safeUrl(p.cover_url) || safeUrl(p.logo_url);
  const meta = [p.industry, p.location].filter(Boolean).map(esc).join(" · ");
  return `
  <a class="card" href="${site("/portfolio/" + encodeURIComponent(p.slug))}" target="_blank" rel="noopener">
    ${cover ? `<img src="${esc(cover)}" alt="" loading="lazy" />` : ""}
    <span class="card-body">
      <span class="item-title">${esc(p.title)}</span>
      ${meta ? `<span class="meta">${meta}</span>` : ""}
      ${p.summary ? `<span class="item-text">${esc(p.summary)}</span>` : ""}
    </span>
  </a>`;
}

function productCard(p: Product) {
  const img = safeUrl(p.thumbnail_url);
  return `
  <a class="card" href="${site("/products/" + encodeURIComponent(p.slug))}" target="_blank" rel="noopener">
    ${img ? `<img src="${esc(img)}" alt="" loading="lazy" />` : ""}
    <span class="card-body">
      <span class="item-title">${esc(p.name)}</span>
      ${p.price_label ? `<span class="meta">${esc(p.price_label)}</span>` : ""}
      ${p.short_description ? `<span class="item-text">${esc(p.short_description)}</span>` : ""}
    </span>
  </a>`;
}

function workView() {
  return `
  <header class="page-head"><h1>Our work</h1><p class="lede">Projects for clients and ready-made products you can use today.</p></header>
  <section id="w-projects"><h2>Projects</h2><p class="muted">Loading…</p></section>
  <section id="w-products"><h2>Products</h2><p class="muted">Loading…</p></section>`;
}

async function fillWork() {
  const [projects, products] = await Promise.all([loadProjects(), loadProducts()]);
  const a = document.getElementById("w-projects");
  const b = document.getElementById("w-products");
  const offline = `<p class="muted">Couldn't load right now. Check your connection, or see <a href="${site("/portfolio")}" target="_blank" rel="noopener">growwww.in</a>.</p>`;
  if (a) a.innerHTML = `<h2>Projects</h2>${projects.length ? projects.map(projectCard).join("") : offline}`;
  if (b) b.innerHTML = `<h2>Products</h2>${products.length ? products.map(productCard).join("") : offline}`;
}

function contactView(preset: string) {
  const services = preset && !FORM_SERVICES.includes(preset) ? [preset, ...FORM_SERVICES] : FORM_SERVICES;
  return `
  <header class="page-head">
    <h1>Start a project</h1>
    <p class="lede">Tell us a little about what you need. We reply within one working day.</p>
  </header>
  <form id="enq" novalidate>
    <label>Your name<input name="name" autocomplete="name" required maxlength="120" /></label>
    <label>Phone or WhatsApp<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" /></label>
    <label>Email<input name="email" type="email" inputmode="email" autocomplete="email" maxlength="200" /></label>
    <label><span>Company <span class="opt">(optional)</span></span><input name="company" autocomplete="organization" maxlength="150" /></label>
    <label>What do you need?
      <select name="service">
        <option value="">Choose a service</option>
        ${services.map((s) => `<option${s === preset ? " selected" : ""}>${esc(s)}</option>`).join("")}
      </select>
    </label>
    <label>Budget
      <select name="budget">${BUDGETS.map((b) => `<option>${esc(b)}</option>`).join("")}</select>
    </label>
    <label>Project details<textarea name="message" rows="4" maxlength="4000" placeholder="What should it do? Any deadline?"></textarea></label>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
    <p class="form-error" role="alert" hidden></p>
    <button class="btn wide" type="submit">Send enquiry</button>
    <p class="fine">By sending this you agree that GrowWWW may contact you about your enquiry. See our <a href="${site("/privacy.html")}" target="_blank" rel="noopener">privacy policy</a>.</p>
  </form>

  <section>
    <h2>Or reach us directly</h2>
    ${contactBar()}
    <p class="muted">${esc(CONTACT.phone)} · ${esc(CONTACT.email)}<br />${esc(CONTACT.hours)}</p>
  </section>

  <section>
    <h2>Offices</h2>
    <div class="list">
      ${OFFICES.map((o) => o.map
        ? `<a class="item" href="${o.map}" target="_blank" rel="noopener"><span class="item-title">${esc(o.city)}</span><span class="item-text">${esc(o.line)}</span><span class="meta">Open in Google Maps</span></a>`
        : `<div class="item"><span class="item-title">${esc(o.city)}</span><span class="item-text">${esc(o.line)}</span></div>`).join("")}
    </div>
  </section>

  <section>
    <h2>Follow GrowWWW</h2>
    <div class="row">${SOCIALS.map((s) => `<a class="chip" href="${s.href}" target="_blank" rel="noopener">${s.label}</a>`).join("")}</div>
    <a class="link" href="${CONTACT.reviewUrl}" target="_blank" rel="noopener">Worked with us? Leave a Google review</a>
  </section>`;
}

let formOpenedAt = Date.now();
function wireForm() {
  const form = document.getElementById("enq") as HTMLFormElement | null;
  if (!form) return;
  formOpenedAt = Date.now();
  const err = form.querySelector(".form-error") as HTMLElement;
  const btn = form.querySelector("button[type=submit]") as HTMLButtonElement;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const show = (m: string) => { err.textContent = m; err.hidden = false; };
    err.hidden = true;
    if (!data.name?.trim()) return show("Please enter your name.");
    if (!data.phone?.trim() && !data.email?.trim()) return show("Please add a phone number or email so we can reply.");
    btn.disabled = true;
    btn.textContent = "Sending…";
    try {
      const res = await fetch(`${SUPABASE.url}/functions/v1/submit-enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: SUPABASE.key, Authorization: `Bearer ${SUPABASE.key}` },
        body: JSON.stringify({ ...data, source_page: "Android app", elapsed_ms: Date.now() - formOpenedAt }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) throw new Error(body.error || "");
      view.innerHTML = `
        <header class="page-head done">
          <h1>Thank you, ${esc(data.name.split(" ")[0])}</h1>
          <p class="lede">We've received your enquiry and will reply within one working day. For anything urgent, call or WhatsApp us.</p>
        </header>
        ${contactBar()}
        <a class="link" href="#/">Back to home</a>`;
    } catch (ex) {
      show((ex as Error).message || "Couldn't send right now. Please check your connection, or call or WhatsApp us.");
      btn.disabled = false;
      btn.textContent = "Send enquiry";
    }
  });
}

function notFound() {
  return `<header class="page-head"><h1>Page not found</h1><a class="link" href="#/">Go to home</a></header>`;
}

// ---------- router ----------
function route() {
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

  view.innerHTML = html;
  window.scrollTo(0, 0);
  const activeTab = top === "service" ? (parts[1] === "algo" ? "algo" : "services") : top;
  tabs.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.tab === activeTab));

  if (top === "home") fillHomeWork();
  if (top === "work") fillWork();
  if (top === "contact") wireForm();
}

// Links that leave the app (website, WhatsApp, maps, socials) open in the phone's own apps.
document.addEventListener("click", (e) => {
  const a = (e.target as HTMLElement).closest("a");
  if (!a) return;
  const href = a.getAttribute("href") || "";
  if (/^(https?:|tel:|mailto:)/i.test(href) && a.target === "_blank") {
    e.preventDefault();
    window.location.href = href;
  }
});

window.addEventListener("hashchange", route);
route();

// Android back button: go back through screens, leave the app from home.
CapApp.addListener("backButton", ({ canGoBack }) => {
  const atHome = !location.hash || location.hash === "#/" || location.hash === "#";
  if (atHome || !canGoBack) CapApp.exitApp();
  else history.back();
}).catch(() => { /* running in a browser */ });
