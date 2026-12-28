import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MessageCircle, Smartphone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";
import { PageHero, primaryBtn, secondaryBtn } from "@/components/PageHero";
import { AlgoOffer } from "@/components/AlgoOffer";
import { QuoteLink } from "@/components/QuoteLink";
import { InlineContactForm } from "@/components/InlineContactForm";
import { PlayAppBanner } from "@/components/PlayAppBanner";
import { Figure, TopicSection, type FigureData, type TopicSectionData } from "@/components/TopicContent";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSiteContent, waLink } from "@/lib/content";
import { intlWhatsAppMessage } from "@/lib/intl";
// Small copy of the SEO config (site details and page titles) - see scripts/seo-meta.mjs.
import seo from "@/generated/seo-meta.json";
import { usePage } from "@/lib/pageContent";
import NotFound from "./NotFound";
import { NoticeTicker, type TickerItem } from "@/components/NoticeTicker";
import { lazy, Suspense } from "react";

// Interactive tools, each loaded only on the page that shows it.
const WIDGETS = {
  "app-cost": lazy(() => import("@/components/AppCostCalculator")),
  "game-cost": lazy(() => import("@/components/GameCostCalculator")),
  apps: lazy(() => import("@/components/AppShowcase")),
  "fno-calendar": lazy(() => import("@/components/tools/FnoCalendar")),
  "position-size": lazy(() => import("@/components/tools/PositionSizeCalculator")),
  "option-payoff": lazy(() => import("@/components/tools/OptionPayoffCalculator")),
  "pharmacy-check": lazy(() => import("@/components/tools/PharmacyCheck")),
};

/**
 * Keyword pages driven by src/seo/seo.config.json (`topic: "platform" | "guide"`):
 * algo trading platform pages (/algo-trading/...) and guides (/guides/...).
 * scripts/prerender-seo.mjs writes the same content into the page's HTML for search engines.
 */
type Topic = {
  topic: "platform" | "guide" | "region" | "area" | "app" | "industry" | "tool";
  h1: string; intro: string; description: string; keywords?: string;
  service?: string; serviceBase?: string; label?: string;
  /** Service preselected in the enquiry form. */
  formService?: string;
  /** An interactive tool shown under the hero, loaded only on its page. */
  widget?: keyof typeof WIDGETS;
  /** Messages for the scrolling bar under the hero. */
  ticker?: (TickerItem & { until?: string })[];
  /** For offers: the last day (YYYY-MM-DD, India time). After it the page says the offer has ended. */
  expires?: string;
  /** Where visitors go once the page has expired. */
  redirectAfterExpiry?: string;
  published?: string; updated?: string;
  figure?: FigureData;
  sections: TopicSectionData[];
  faqs?: { q: string; a: string; until?: string }[];
  related?: string[];
};
const PAGES = seo.pages as Record<string, Partial<Topic>>;
const ORIGIN = seo.site.origin;
const ORG = { "@id": `${ORIGIN}/#organization` };
const APP = (seo.site as { app?: { name: string; packageId: string; playUrl: string; os: string } }).app;

const isPastDay = (day?: string) => !!day && Date.now() > new Date(day + "T23:59:59+05:30").getTime();
const formatDate = (iso?: string) =>
  iso ? new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "";

export default function TopicPage() {
  const { pathname } = useLocation();
  const page = usePage<Topic>(pathname);
  const contact = useSiteContent("contact");
  if (!page?.topic) return <NotFound />;

  const isGuide = page.topic === "guide";
  const isApp = page.topic === "app";
  // Platform pages and guides are about algo trading unless they belong to another service.
  const isTool = page.topic === "tool";
  const isAlgo = isTool || ((page.topic === "platform" || isGuide) && (!page.serviceBase || page.serviceBase === "/services/algo-trading"));
  const Widget = page.widget ? WIDGETS[page.widget] : undefined;
  // Time-limited content (see scripts/expiry.mjs): the build drops it after its date, and this
  // does the same for pages built before the date.
  const isPast = (day?: string) => !!day && Date.now() > new Date(day + "T23:59:59+05:30").getTime();
  const ended = isPast(page.expires);
  if (ended && page.redirectAfterExpiry) return <Navigate to={page.redirectAfterExpiry} replace />;
  const live = <T extends { until?: string }>(items?: T[]) => items?.filter((x) => !isPast(x.until));
  const ticker = live(page.ticker);
  const faqs = live(page.faqs);
  // Quick answers in the body (section.qa) also go into the FAQ schema, links reduced to plain text.
  const qaFaqs = page.sections.flatMap((sec) => (sec.qa || []).map((x) => ({ q: x.q, a: x.a.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1") })));
  const base = page.serviceBase ? PAGES[page.serviceBase] : undefined;
  const baseLabel = base?.label || base?.h1 || "Services";
  const url = ORIGIN + pathname;
  const related = (page.related || []).filter((r) => PAGES[r] && !isPastDay(PAGES[r]?.expires));

  const schema: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", item: ORIGIN + "/" },
        ...(page.serviceBase ? [{ name: baseLabel, item: ORIGIN + page.serviceBase }] : []),
        { name: page.h1, item: url },
      ].map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
    },
    ...(isGuide
      ? [{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: page.h1,
          description: page.description,
          url,
          mainEntityOfPage: url,
          image: ORIGIN + (page.figure?.src || seo.site.shareImage),
          datePublished: page.published,
          dateModified: page.updated,
          author: ORG,
          publisher: ORG,
          keywords: page.keywords,
        }]
      : []),
    ...(isTool && page.widget
      ? [{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: page.h1,
          description: page.description,
          url,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any (web browser)",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          publisher: ORG,
        }]
      : []),
    ...(isApp && APP
      ? [{
          "@context": "https://schema.org",
          "@type": "MobileApplication",
          name: APP.name,
          operatingSystem: APP.os,
          applicationCategory: "BusinessApplication",
          url,
          installUrl: APP.playUrl,
          downloadUrl: APP.playUrl,
          description: page.description,
          image: ORIGIN + "/images/app/app-home.webp",
          screenshot: ["app-home", "app-algo", "app-services"].map((n) => `${ORIGIN}/images/app/${n}.webp`),
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          publisher: ORG,
        }]
      : []),
    ...(faqs?.length || qaFaqs.length
      ? [{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [...qaFaqs, ...(faqs || [])].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-background">
      <Seo path={pathname} schema={schema} />
      <Navbar />

      <PageHero
        title={page.h1}
        intro={page.intro}
        trail={page.serviceBase ? [{ label: baseLabel, to: page.serviceBase }] : []}
        current={isGuide ? "Guide" : isApp ? "Android app" : isTool ? (page.widget ? "Free tool" : undefined) : page.service}
        actions={
          <>
            {isApp && APP ? (
              <a href={APP.playUrl} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
                <Smartphone className="h-4 w-4" /> Get it on Google Play
              </a>
            ) : (
              <QuoteLink className={primaryBtn}>
                {isGuide && isAlgo ? "Talk to an algo developer" : "Get a free quote"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </QuoteLink>
            )}
            <a href={waLink(contact.whatsapp, intlWhatsAppMessage(pathname) ?? (isApp ? "Hi GrowWWW, I found you through your app. I'd like to discuss a project." : isAlgo ? `Hi GrowWWW, I read "${page.h1}" and I'd like to discuss my strategy.` : `Hi GrowWWW, I read "${page.h1}" and I'd like to discuss my project.`))} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
          </>
        }
        aside={page.figure ? <Figure figure={page.figure} /> : isApp ? (
          <div className="mx-auto flex justify-center gap-3">
            {["app-home", "app-algo"].map((n, i) => (
              <div key={n} className={`w-40 rounded-[1.8rem] border-[5px] border-[hsl(30_10%_14%)] bg-black shadow-[0_30px_60px_-25px_#000,0_0_0_1px_hsl(38_65%_62%/0.4)] sm:w-48 ${i ? "mt-10" : ""}`}>
                <img src={`/images/app/${n}.webp`} alt={i ? "Live algo trading demo in the GrowWWW app" : "GrowWWW app home screen"} width={540} height={960} className="block w-full rounded-[1.4rem]" />
              </div>
            ))}
          </div>
        ) : undefined}
      >
        {isGuide && page.updated && (
          <p className="mt-6 text-sm text-muted-foreground">
            Updated <time dateTime={page.updated}>{formatDate(page.updated)}</time> by the GrowWWW {isAlgo ? "algo team" : "team"}
          </p>
        )}
      </PageHero>

      {ended ? (
        <div className="px-4 pt-8">
          <p className="container mx-auto max-w-7xl rounded-xl border border-border px-6 py-4 text-sm text-muted-foreground">
            This offer ended on {formatDate(page.expires)}. Message us to hear about our current offers.
          </p>
        </div>
      ) : ticker?.length ? (
        <NoticeTicker items={ticker} label={page.widget ? "About this estimate" : "Offer"} />
      ) : null}

      {Widget && (
        <Suspense fallback={<div className="min-h-[32rem]" />}>
          <Widget />
        </Suspense>
      )}

      {isAlgo && !isGuide && <AlgoOffer context={page.h1} />}

      {page.sections.map((s, i) => (
        <TopicSection key={s.h2} section={s} paper={i % 2 === 0} />
      ))}

      {isAlgo && isGuide && <AlgoOffer context={page.h1} />}
      {isAlgo && <PlayAppBanner variant="algo" />}

      {isAlgo && <div className="px-4 pb-4 pt-2">
        <p className="container mx-auto max-w-7xl border-l-2 border-primary pl-5 text-sm leading-relaxed text-muted-foreground">
          Trading involves risk. GrowWWW builds and maintains software; we don't give investment advice, manage money or promise returns.
          {isGuide && " This guide is general information, not legal or financial advice."}
        </p>
      </div>}

      {faqs?.length ? (
        <section className="px-4 py-16 md:py-20">
          <div className="container mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="font-display text-4xl md:text-5xl">Common questions</h2>
            <Accordion type="single" collapsible defaultValue="f-0" className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`f-${i}`} className="border-border">
                  <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline md:text-lg">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      ) : null}

      {related.length > 0 && (
        <section className="border-t border-border px-4 py-16">
          <div className="container mx-auto max-w-7xl">
            <h2 className="font-display text-3xl md:text-4xl">Read next</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[...related, ...(page.serviceBase ? [page.serviceBase] : [])].map((r) => (
                <li key={r}>
                  <Link to={r} className="group flex h-full items-start justify-between gap-3 rounded-2xl border border-border p-5 transition-colors hover:border-primary">
                    <span>
                      <span className="block text-xs text-muted-foreground">{PAGES[r]?.topic === "guide" ? "Guide" : "Service"}</span>
                      <span className="mt-1 block font-display text-xl leading-snug">{PAGES[r]?.label || PAGES[r]?.h1}</span>
                    </span>
                    <ArrowUpRight className="mt-1 h-5 w-5 flex-shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="px-4 pt-4">
        <div className="container mx-auto max-w-7xl">
          <InlineContactForm
            service={page.formService ?? (isAlgo ? "Algo trading software" : page.topic === "industry" ? "Mobile app (Android / iOS)" : undefined)}
            heading={isGuide && isAlgo ? "Tell us about the strategy you want automated" : isApp || isGuide ? "Tell us about your project" : `Talk to us about ${page.service}`}
            subheading="Share a few details. We'll reply within 24–48 hours with a plan and a clear quote."
          />
        </div>
      </section>
      <Footer />
    </div>
  );
}
