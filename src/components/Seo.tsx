import { useEffect, useState } from "react";
import { loadPage } from "@/lib/pageContent";
// Small copy of the SEO config (site details and page titles) - see scripts/seo-meta.mjs.
import seo from "@/generated/seo-meta.json";

type SeoPage = { title: string; service?: string; city?: string; areaServed?: string | object };
const pages = seo.pages as Record<string, SeoPage>;

interface SeoProps {
  /** Route key from src/seo/seo.config.json, e.g. "/about". */
  path?: string;
  /** Override or supply title/description (used for dynamic pages like products). */
  title?: string;
  description?: string;
  /** Canonical path if different from `path` (e.g. "/products/my-product"). */
  canonicalPath?: string;
  image?: string;
  /** Hide this page from search engines (admin, 404). */
  noindex?: boolean;
  /** Extra JSON-LD objects for this page (FAQ, Service, Product...). */
  schema?: object[];
}

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setCanonical = (href: string | null) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
};

/**
 * Sets the page title, description, canonical URL, social tags and structured data.
 * Renders nothing. The same text is baked into the HTML at build time by
 * scripts/prerender-seo.mjs, so search engines see it without running JavaScript.
 */
export const Seo = ({ path, title, description, canonicalPath, image, noindex, schema = [] }: SeoProps) => {
  const page = path ? pages[path] : undefined;
  // Description and keywords live in the page's own text file, so they don't weigh down every page.
  // The HTML already carries them for search engines; this keeps them right after in-site navigation.
  const [text, setText] = useState<{ path?: string; description?: string; keywords?: string }>({});
  useEffect(() => {
    if (!path || description) return;
    let live = true;
    loadPage(path).then((p) => live && setText({ path, ...((p as { description?: string; keywords?: string }) || {}) }));
    return () => {
      live = false;
    };
  }, [path, description]);
  const own = text.path === path ? text : {};
  const finalTitle = title ?? page?.title ?? seo.site.name;
  const finalDescription = description ?? own.description ?? "";
  const canonical = canonicalPath ?? path;
  const schemaKey = JSON.stringify(schema);

  useEffect(() => {
    const url = canonical ? seo.site.origin + (canonical === "/" ? "/" : canonical) : null;
    const img = image && /^https?:/.test(image) ? image : seo.site.origin + (image ?? seo.site.shareImage);

    document.title = finalTitle;
    if (finalDescription) setMeta("name", "description", finalDescription);
    if (own.keywords) setMeta("name", "keywords", own.keywords);
    setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large");
    setCanonical(noindex ? null : url);
    setMeta("property", "og:title", finalTitle);
    if (finalDescription) setMeta("property", "og:description", finalDescription);
    setMeta("property", "og:image", img);
    if (url) setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", finalTitle);
    if (finalDescription) setMeta("name", "twitter:description", finalDescription);
    setMeta("name", "twitter:image", img);

    // Page-specific structured data (the organisation schema lives in the built HTML).
    document.head.querySelectorAll('script[data-seo="page"]').forEach((n) => n.remove());
    const extra: object[] = [...JSON.parse(schemaKey)];
    if (page?.service && canonical) {
      extra.push({
        "@context": "https://schema.org",
        "@type": "Service",
        name: page.service,
        description: finalDescription,
        url: seo.site.origin + canonical,
        provider: { "@id": seo.site.organization["@id"] },
        areaServed: page.city
          ? { "@type": "City", name: page.city }
          : page.areaServed && typeof page.areaServed === "object"
            ? page.areaServed
            : page.areaServed && page.areaServed !== "all"
            ? (seo.site.regionAreas as Record<string, object>)[page.areaServed as string]
            : seo.site.serviceArea,
      });
    }
    extra.forEach((obj) => {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.dataset.seo = "page";
      s.text = JSON.stringify(obj);
      document.head.appendChild(s);
    });
  }, [finalTitle, finalDescription, own.keywords, canonical, image, noindex, schemaKey, page?.service]);

  return null;
};

export const seoConfig = seo;
