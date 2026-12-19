// Public data for the website: products, portfolio, client logos and site text.
//
// Every build saves a copy of these tables into the page code (scripts/snapshot-data.mjs), so pages
// show them instantly. The live database is read in the background and replaces the copy when it
// answers. If it can't be reached (some Indian networks block *.supabase.co) or is down, the copy
// stays - the website never waits on the database.
//
// Reads use plain web requests, not the Supabase library, so visitors don't download it.
// Light copy (no long texts) in the main page code; the full copy loads only when it's needed.
import savedData from "@/generated/snapshot-lite.json";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/integrations/supabase/config";

export type SnapshotTable = "products" | "portfolio_projects" | "client_logos" | "site_content";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = any;

const SAVED = savedData as unknown as Partial<Record<SnapshotTable, Row[]>>;

/** The light copy saved at build time (long texts such as product descriptions left out). */
export const snapshot = (table: SnapshotTable): Row[] => SAVED[table] ?? [];

let full: Promise<Partial<Record<SnapshotTable, Row[]>>> | undefined;
/** The full copy saved at build time, loaded on first use. */
export const fullSnapshot = async (table: SnapshotTable): Promise<Row[]> => {
  full ??= import("@/generated/snapshot.json").then((m) => m.default as unknown as Partial<Record<SnapshotTable, Row[]>>);
  return (await full)[table] ?? [];
};
/** The saved copy for React Query's placeholderData: undefined when there is none, so pages show their loading state. */
export const saved = (table: SnapshotTable): Row[] | undefined => (SAVED[table]?.length ? SAVED[table] : undefined);

export const ACTIVE_PRODUCTS = "select=*&is_active=eq.true&order=display_order.asc";
export const PUBLISHED_PROJECTS = "select=*&is_published=eq.true&order=is_featured.desc,display_order.asc,created_at.desc";
export const CLIENT_LOGOS = "select=*&order=display_order.asc";

const HEADERS = { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` };

/** Read rows from the live database (PostgREST query string), giving up after `ms`. */
export async function liveRows(table: SnapshotTable, query: string, ms = 4000): Promise<Row[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, { headers: HEADERS, signal: AbortSignal.timeout(ms) });
  if (!res.ok) throw new Error(`${table}: HTTP ${res.status}`);
  return res.json();
}

/** Live rows, or the saved copy (shaped by `fromSnapshot`) if the database can't be reached. */
export async function readWithFallback<T>(table: SnapshotTable, query: string, fromLive: (rows: Row[]) => T, fromSnapshot: (rows: Row[]) => T): Promise<T> {
  try {
    return fromLive(await liveRows(table, query));
  } catch {
    return fromSnapshot(await fullSnapshot(table));
  }
}

/** Call a Supabase edge function with the public key. Returns its JSON body and HTTP status. */
export async function invokeFunction(name: string, body: unknown, ms = 12000): Promise<{ ok: boolean; status: number; data: Row }> {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/${name}`, {
    method: "POST",
    headers: { ...HEADERS, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(ms),
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
}
