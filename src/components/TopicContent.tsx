import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { QuoteLink } from "@/components/QuoteLink";

/**
 * Body content for config-driven pages (algo platform pages, guides and the algo service page).
 * Text can contain inline links written as [label](/path); the same syntax is turned into
 * plain <a> links by scripts/prerender-seo.mjs, so Google sees the same links without JavaScript.
 */
export type TopicSectionData = {
  h2: string;
  intro?: string;
  paras?: string[];
  bullets?: string[];
  steps?: { title: string; text: string }[];
  links?: { to: string; label: string; text?: string }[];
  /** Short direct answers to the exact questions people search, each as a question heading and one paragraph. */
  qa?: { q: string; a: string }[];
  /** A "get a quote" button shown at the end of the section, with this label. */
  cta?: string;
};
export type FigureData = { src: string; alt: string; width: number; height: number };

const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

export const RichText = ({ text }: { text: string }) => {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    out.push(text.slice(last, m.index));
    out.push(
      <Link key={m.index} to={m[2]} className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
        {m[1]}
      </Link>
    );
    last = (m.index ?? 0) + m[0].length;
  }
  out.push(text.slice(last));
  return <>{out.map((n, i) => <Fragment key={i}>{n}</Fragment>)}</>;
};

export const Figure = ({ figure, paper = false }: { figure: FigureData; paper?: boolean }) => (
  <figure className={`overflow-hidden rounded-[1.75rem] border ${paper ? "border-paper-border" : "border-border"} bg-[hsl(30_12%_6%)]`}>
    <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" className="h-auto w-full" />
  </figure>
);

/** One content section: heading on the left, body on the right (stacks on phones). */
export const TopicSection = ({ section, paper = false }: { section: TopicSectionData; paper?: boolean }) => {
  const muted = paper ? "text-paper-muted" : "text-muted-foreground";
  const rule = paper ? "border-paper-border divide-paper-border" : "border-border divide-border";
  return (
    <section className={`px-4 py-16 md:py-20 ${paper ? "bg-paper text-paper-foreground" : ""}`}>
      <div className="container mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
        <div>
          <h2 className="font-display text-3xl leading-[1.08] md:text-[2.6rem]">{section.h2}</h2>
          {section.intro && <p className={`mt-4 max-w-sm ${muted}`}><RichText text={section.intro} /></p>}
        </div>
        <div className="min-w-0 max-w-3xl space-y-6">
          {section.paras?.map((p) => (
            <p key={p} className={`text-base leading-[1.75] sm:text-[1.0625rem] ${muted}`}><RichText text={p} /></p>
          ))}
          {section.bullets && (
            <ul className={`divide-y border-y ${rule}`}>
              {section.bullets.map((b) => (
                <li key={b} className="flex gap-3 py-3.5 text-base leading-relaxed">
                  <span className="mt-[0.65em] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" aria-hidden />
                  <span><RichText text={b} /></span>
                </li>
              ))}
            </ul>
          )}
          {section.qa && (
            <dl className={`divide-y border-y ${rule}`}>
              {section.qa.map((x) => (
                <div key={x.q} className="py-5">
                  <dt><h3 className="text-lg font-semibold">{x.q}</h3></dt>
                  <dd className={`mt-1.5 text-base leading-relaxed ${muted}`}><RichText text={x.a} /></dd>
                </div>
              ))}
            </dl>
          )}
          {section.cta && (
            <QuoteLink className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[hsl(var(--primary-glow))]">
              {section.cta} <ArrowUpRight className="h-4 w-4" />
            </QuoteLink>
          )}
          {section.steps && (
            <ol className={`divide-y border-y ${rule}`}>
              {section.steps.map((st, i) => (
                <li key={st.title} className="grid grid-cols-[2.75rem_1fr] gap-3 py-5">
                  <span className="font-display text-3xl leading-none text-primary">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{st.title}</h3>
                    <p className={`mt-1.5 text-sm leading-relaxed sm:text-base ${muted}`}><RichText text={st.text} /></p>
                  </div>
                </li>
              ))}
            </ol>
          )}
          {section.links && (
            <ul className={`divide-y border-y ${rule}`}>
              {section.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="group grid gap-1 py-4 sm:grid-cols-[1fr_1.2fr] sm:gap-6">
                    <span className="flex items-start justify-between gap-3 font-display text-xl leading-snug group-hover:text-primary">
                      {l.label}
                      <ArrowUpRight className="mt-1 h-4 w-4 flex-shrink-0 text-primary sm:hidden" aria-hidden />
                    </span>
                    {l.text && <span className={`text-sm leading-relaxed sm:pt-1 ${muted}`}>{l.text}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
