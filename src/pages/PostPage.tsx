import { Link, useParams } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";
import { PageHero, primaryBtn, secondaryBtn } from "@/components/PageHero";
import { AlgoOffer } from "@/components/AlgoOffer";
import { QuoteLink } from "@/components/QuoteLink";
import { InlineContactForm } from "@/components/InlineContactForm";
import { useSiteContent, waLink } from "@/lib/content";
import { POSTS_BASE, postDate, usePost } from "@/lib/posts";
import { mdToHtml, readingMinutes } from "@/lib/markdown.js";
import { publicFileUrl } from "@/integrations/supabase/config";
import NotFound from "./NotFound";

const ORIGIN = "https://www.growwww.in";

/** One algo update post: /algo-updates/<slug>. */
export default function PostPage() {
  const { slug } = useParams();
  const { data: p, isLoading } = usePost(slug);
  const contact = useSiteContent("contact");
  if (!isLoading && !p) return <NotFound />;
  const url = `${ORIGIN}${POSTS_BASE}/${slug}`;
  const cover = p?.cover_url ? publicFileUrl("posts", p.cover_url) : undefined;

  return (
    <div className="min-h-screen bg-background">
      {p && (
        <Seo
          title={p.seo_title || `${p.title} | GrowWWW`}
          description={p.excerpt.slice(0, 160)}
          canonicalPath={`${POSTS_BASE}/${p.slug}`}
          image={cover}
          schema={[
            {
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: p.title,
              description: p.excerpt,
              url,
              mainEntityOfPage: url,
              image: cover,
              datePublished: p.published_at,
              dateModified: p.updated_at,
              author: { "@id": `${ORIGIN}/#organization` },
              publisher: { "@id": `${ORIGIN}/#organization` },
              keywords: p.tags.join(", "),
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${ORIGIN}/` },
                { "@type": "ListItem", position: 2, name: "Algo updates", item: `${ORIGIN}${POSTS_BASE}` },
                { "@type": "ListItem", position: 3, name: p.title, item: url },
              ],
            },
          ]}
        />
      )}
      <Navbar />
      <PageHero
        title={p?.title || "Loading…"}
        intro={p?.excerpt}
        trail={[{ label: "Algo updates", to: POSTS_BASE }]}
        current={p?.category}
        ratings={false}
        actions={
          <>
            <QuoteLink className={primaryBtn}>Get a free strategy check <ArrowRight className="h-4 w-4" /></QuoteLink>
            <a href={waLink(contact.whatsapp, `Hi GrowWWW, I read "${p?.title || "your post"}" and want to automate my strategy. My broker is: `)} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
          </>
        }
      >
        {p && (
          <p className="mt-6 text-sm text-muted-foreground">
            <time dateTime={p.published_at || undefined}>{postDate(p.published_at)}</time>
            {p.updated_at && p.published_at && p.updated_at.slice(0, 10) !== p.published_at.slice(0, 10) && <> · Updated <time dateTime={p.updated_at}>{postDate(p.updated_at)}</time></>}
            {p.body && <> · {readingMinutes(p.body)} min read</>} · GrowWWW algo team
          </p>
        )}
      </PageHero>

      {p && (
        <article className="px-4 py-12 md:py-16">
          <div className="container mx-auto max-w-3xl">
            {cover && <img src={cover} alt="" width={1200} height={675} className="mb-10 aspect-[16/9] w-full rounded-2xl object-cover" />}
            <div className="post-body" dangerouslySetInnerHTML={{ __html: mdToHtml(p.body || "") }} />
            <p className="mt-12 border-l-2 border-primary pl-5 text-sm leading-relaxed text-muted-foreground">
              General information, not investment, legal or tax advice. Trading involves risk. GrowWWW builds and maintains trading software; we don't give tips, manage money or promise returns.
            </p>
            <p className="mt-6 text-sm"><Link to={POSTS_BASE} className="text-primary underline">All algo updates</Link> · <Link to="/tools" className="text-primary underline">Free trading tools</Link></p>
          </div>
        </article>
      )}

      <AlgoOffer context={p?.title || "algo update"} />
      <section className="px-4 pt-4">
        <div className="container mx-auto max-w-7xl">
          <InlineContactForm service="Algo trading software" heading="Tell us about the strategy you want automated" subheading="Share a few details. We'll reply within 24–48 hours with a plan and a clear quote." />
        </div>
      </section>
      <Footer />
    </div>
  );
}
