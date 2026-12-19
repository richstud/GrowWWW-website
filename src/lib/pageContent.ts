// Page text (sections, FAQs, areas...) from src/seo/seo.config.json, one small file per page
// (written by scripts/seo-meta.mjs). A page downloads only its own text, so adding pages never
// makes other pages slower. Titles, links and site details are in src/generated/seo-meta.json.
const files = import.meta.glob<Record<string, unknown>>("/src/generated/pages/*.json", { import: "default" });

const fileFor = (path: string) => `/src/generated/pages/${path === "/" ? "home" : path.slice(1).replace(/\//g, "__")}.json`;
const cache = new Map<string, unknown>();
const pending = new Map<string, Promise<unknown>>();

export const hasPage = (path?: string) => !!path && fileFor(path) in files;

export function loadPage(path: string): Promise<unknown> {
  if (cache.has(path)) return Promise.resolve(cache.get(path));
  if (!pending.has(path)) {
    const load = files[fileFor(path)];
    pending.set(
      path,
      (load ? load() : Promise.resolve(undefined)).then((data) => {
        cache.set(path, data);
        return data;
      }),
    );
  }
  return pending.get(path)!;
}

/**
 * The full text of a page. While it loads, the page waits behind the site's loading screen
 * (React Suspense), exactly like the page's code does. Returns undefined for unknown paths.
 */
export function usePage<T>(path?: string): T | undefined {
  if (!path || !hasPage(path)) return undefined;
  if (!cache.has(path)) throw loadPage(path);
  return cache.get(path) as T;
}
