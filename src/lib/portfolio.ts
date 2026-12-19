import { useQuery } from "@tanstack/react-query";
import { publicFileUrl } from "@/integrations/supabase/config";
import type { Tables } from "@/integrations/supabase/types";
import { PUBLISHED_PROJECTS, readWithFallback, saved, snapshot } from "@/lib/snapshot";

export type Project = Tables<"portfolio_projects">;

export const projectImage = (url?: string | null) => publicFileUrl("portfolio", url);

export function usePortfolio(opts: { featuredOnly?: boolean; limit?: number } = {}) {
  const shape = (rows: Project[]) => {
    let r = opts.featuredOnly ? rows.filter((p) => p.is_featured) : rows;
    if (opts.limit) r = r.slice(0, opts.limit);
    return r;
  };
  return useQuery({
    queryKey: ["portfolio", opts],
    queryFn: () => readWithFallback("portfolio_projects", PUBLISHED_PROJECTS, shape, shape),
    placeholderData: () => {
      const rows = saved("portfolio_projects");
      return rows ? shape(rows) : undefined;
    },
  });
}

export function useProject(slug?: string) {
  const find = (rows: Project[]) => rows.find((r) => r.slug === slug) ?? null;
  return useQuery({
    queryKey: ["portfolio-project", slug],
    enabled: !!slug,
    queryFn: () =>
      readWithFallback("portfolio_projects", `select=*&slug=eq.${encodeURIComponent(slug!)}&limit=1`, (rows) => rows[0] ?? null, find),
    placeholderData: () => find(snapshot("portfolio_projects")) ?? undefined,
  });
}
