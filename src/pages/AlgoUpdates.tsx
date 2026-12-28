import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";
import { PageHero } from "@/components/PageHero";
import { AlgoOffer } from "@/components/AlgoOffer";
import { PAGE_SIZE, POSTS_BASE, postDate, usePosts } from "@/lib/posts";
import { publicFileUrl } from "@/integrations/supabase/config";

/** /algo-updates: list of posts, newest first, 20 per page. */
export default function AlgoUpdates() {
  const [page, setPage] = useState(0);
  const { data = [], isLoading } = usePosts(page);
  const posts = data.slice(0, PAGE_SIZE);
  const more = data.length > PAGE_SIZE;

  return (
    <div className="min-h-screen bg-background">
      <Seo path={POSTS_BASE} />
      <Navbar />
      <PageHero
        title="Algo Trading Updates"
        intro="SEBI, NSE and broker API changes explained for algo traders, plus backtests and how-tos from the GrowWWW algo team. Plain facts, no tips."
        current="Algo updates"
      />
      <section className="px-4 py-12 md:py-16">
        <div className="container mx-auto max-w-7xl">
          {isLoading && !posts.length ? (
            <p className="text-muted-foreground">Loading posts…</p>
          ) : !posts.length ? (
            <p className="text-muted-foreground">The first posts are on their way. Meanwhile, try our <Link to="/tools" className="text-primary underline">free trading tools</Link>.</p>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <li key={p.id}>
                  <Link to={`${POSTS_BASE}/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border transition-colors hover:border-primary">
                    {p.cover_url && (
                      <img src={publicFileUrl("posts", p.cover_url)} alt="" width={1200} height={675} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <span className="text-xs text-muted-foreground">{p.category} · {postDate(p.published_at)}</span>
                      <span className="mt-2 font-display text-2xl leading-snug">{p.title}</span>
                      <span className="mt-3 line-clamp-3 text-sm text-muted-foreground">{p.excerpt}</span>
                      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm text-primary">Read <ArrowUpRight className="h-4 w-4" /></span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {(page > 0 || more) && (
            <div className="mt-10 flex gap-3">
              {page > 0 && <button type="button" onClick={() => { setPage(page - 1); window.scrollTo(0, 0); }} className="rounded-full border border-border px-5 py-2 text-sm hover:border-primary">Newer posts</button>}
              {more && <button type="button" onClick={() => { setPage(page + 1); window.scrollTo(0, 0); }} className="rounded-full border border-border px-5 py-2 text-sm hover:border-primary">Older posts</button>}
            </div>
          )}
        </div>
      </section>
      <AlgoOffer context="algo trading updates" />
      <Footer />
    </div>
  );
}
