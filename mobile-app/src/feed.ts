// Live content for the app, published by every website build at growwww.in/app-feed.json.
// The app always opens straight away with what it already has (built-in copy, or the last
// feed it saved), then checks for a newer feed in the background and re-renders if it changed.
import {
  ALGO_PLATFORMS, ALGO_STEPS, APPS, BUDGETS, CONTACT, DEMOS, FORM_SERVICES, NOTICES, OFFICES, PROCESS, SERVICES, SOCIALS,
} from "./data";

const FEED_URL = "https://www.growwww.in/app-feed.json";
const KEY = "feed:v1";

export type Feed = {
  version: string;
  contact?: Partial<typeof CONTACT>;
  offices?: typeof OFFICES;
  socials?: typeof SOCIALS;
  services?: typeof SERVICES;
  algoPlatforms?: typeof ALGO_PLATFORMS;
  algoSteps?: typeof ALGO_STEPS;
  process?: typeof PROCESS;
  budgets?: string[];
  formServices?: string[];
  notices?: typeof NOTICES;
  apps?: typeof APPS;
  demos?: typeof DEMOS;
  products?: unknown[];
  portfolio_projects?: unknown[];
};

let current = "built-in";
export const feedData: { products: unknown[] | null; portfolio_projects: unknown[] | null } = { products: null, portfolio_projects: null };

const swap = <T>(target: T[], next: T[] | undefined) => {
  if (Array.isArray(next) && next.length) target.splice(0, target.length, ...next);
};

const today = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10); // India date

function apply(f: Feed) {
  if (f.contact && typeof f.contact === "object") Object.assign(CONTACT, f.contact);
  swap(OFFICES, f.offices);
  swap(SOCIALS, f.socials);
  swap(SERVICES, f.services);
  swap(ALGO_PLATFORMS, f.algoPlatforms);
  swap(ALGO_STEPS, f.algoSteps);
  swap(PROCESS, f.process);
  swap(BUDGETS, f.budgets);
  swap(FORM_SERVICES, f.formServices);
  if (Array.isArray(f.notices)) NOTICES.splice(0, NOTICES.length, ...f.notices);
  swap(APPS, f.apps);
  swap(DEMOS, f.demos);
  if (Array.isArray(f.products) && f.products.length) feedData.products = f.products;
  if (Array.isArray(f.portfolio_projects) && f.portfolio_projects.length) feedData.portfolio_projects = f.portfolio_projects;
  current = f.version;
}

/** Offers that have ended are hidden even if the phone is offline and the feed is old. */
export const activeNotices = () => NOTICES.filter((n) => !n.until || n.until >= today());

/** Use the last saved feed, if any. Call before the first render. */
export function loadSavedFeed() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null") as Feed | null;
    if (saved?.version) apply(saved);
  } catch { /* keep the built-in copy */ }
}

/** Fetch the latest feed. Calls onChange only when the content is different from what is shown. */
export async function refreshFeed(onChange: () => void) {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const res = await fetch(`${FEED_URL}?t=${Date.now()}`, { signal: ctrl.signal, cache: "no-store" });
    clearTimeout(timer);
    if (!res.ok) return;
    const f = (await res.json()) as Feed;
    if (!f?.version || f.version === current) return;
    apply(f);
    try { localStorage.setItem(KEY, JSON.stringify(f)); } catch { /* storage full: still shown this time */ }
    onChange();
  } catch { /* offline or blocked: keep what we have */ }
}
