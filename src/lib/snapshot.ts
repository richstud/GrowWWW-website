// Some Indian networks (Jio, Airtel, ACT and others) block or hang requests to *.supabase.co.
// Every build saves a copy of the public tables to /data/<table>.json on growwww.in itself
// (scripts/snapshot-data.mjs). Public pages read live data first and fall back to that copy
// when the live request fails or is too slow, so visitors on those networks still see everything.

export type SnapshotTable = "products" | "portfolio_projects" | "client_logos" | "site_content";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = any;

const cache: Partial<Record<SnapshotTable, Promise<Row[]>>> = {};

export function snapshot(table: SnapshotTable): Promise<Row[]> {
  if (!cache[table]) {
    cache[table] = fetch(`/data/${table}.json`, { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : []))
      .then((rows) => (Array.isArray(rows) ? rows : []))
      .catch(() => []);
  }
  return cache[table]!;
}

const timeout = (ms: number) =>
  new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms));

/** Run a live read; if it errors or takes longer than `ms`, use the copy saved at build time. */
export async function readWithFallback<T>(
  table: SnapshotTable,
  live: () => PromiseLike<{ data: unknown; error: unknown }>,
  fromSnapshot: (rows: Row[]) => T,
  ms = 3500,
): Promise<T> {
  try {
    const res = await Promise.race([Promise.resolve(live()), timeout(ms)]);
    if (res.error) throw res.error;
    return res.data as T;
  } catch {
    return fromSnapshot(await snapshot(table));
  }
}
