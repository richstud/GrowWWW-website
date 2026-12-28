import { useQuery } from "@tanstack/react-query";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/integrations/supabase/config";

/** Algo updates posts (table public.posts). Written in admin, pre-built into pages by the site build. */
export type Post = {
  id: string; slug: string; title: string; seo_title: string | null; excerpt: string; body?: string;
  cover_url: string | null; category: string; tags: string[]; is_published: boolean;
  published_at: string | null; updated_at: string;
};
export const POSTS_BASE = "/algo-updates";
export const PAGE_SIZE = 20;
const LIST_COLS = "id,slug,title,seo_title,excerpt,cover_url,category,tags,is_published,published_at,updated_at";
const HEADERS = { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}` };

async function live<T>(query: string, ms = 4000): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/posts?${query}`, { headers: HEADERS, signal: AbortSignal.timeout(ms) });
  if (!res.ok) throw new Error(`posts: HTTP ${res.status}`);
  return res.json();
}
/** List copy written by the build (public file, so it works where *.supabase.co is blocked). */
const builtList = async (): Promise<Post[]> => {
  try {
    const r = await fetch("/data/posts.json", { cache: "no-cache" });
    return r.ok ? r.json() : [];
  } catch {
    return [];
  }
};

export function usePosts(page: number) {
  return useQuery({
    queryKey: ["posts", page],
    queryFn: async () => {
      const from = page * PAGE_SIZE;
      try {
        return await live<Post[]>(`select=${LIST_COLS}&is_published=eq.true&order=published_at.desc&offset=${from}&limit=${PAGE_SIZE + 1}`);
      } catch {
        return (await builtList()).slice(from, from + PAGE_SIZE + 1);
      }
    },
  });
}

/** One post: the copy embedded in the pre-built page first, then the live database. */
export function usePost(slug?: string) {
  return useQuery({
    queryKey: ["post", slug],
    enabled: !!slug,
    queryFn: async (): Promise<Post | null> => {
      const el = document.getElementById("post-data");
      let embedded: Post | null = null;
      if (el?.textContent) {
        try {
          const p = JSON.parse(el.textContent) as Post;
          if (p.slug === slug) embedded = p;
        } catch { /* ignore */ }
      }
      try {
        const rows = await live<Post[]>(`select=*&slug=eq.${encodeURIComponent(slug!)}&is_published=eq.true&limit=1`);
        return rows[0] ?? null;
      } catch {
        return embedded;
      }
    },
    placeholderData: () => {
      const el = typeof document !== "undefined" ? document.getElementById("post-data") : null;
      try {
        const p = el?.textContent ? (JSON.parse(el.textContent) as Post) : null;
        return p?.slug === slug ? p : undefined;
      } catch {
        return undefined;
      }
    },
  });
}

export const postDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }) : "";
