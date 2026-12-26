import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Google Analytics 4. Set VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX in .env to turn it on.
// Records a page view on every route change and a "generate_lead" event when the enquiry form is sent.
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export const Analytics = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!GA_ID || window.gtag) return;
    // Queue calls now; download Google's script only once the page has fully loaded and the
    // browser is idle, so analytics never competes with the page itself for speed.
    const load = () => {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(s);
    };
    const whenIdle = () => ("requestIdleCallback" in window ? (window as Window & { requestIdleCallback: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2000));
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { send_page_view: false });
    // Count WhatsApp, phone and email clicks as leads, with the page they came from.
    document.addEventListener("click", (e) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const kind = href.startsWith("https://wa.me") ? "whatsapp" : href.startsWith("tel:") ? "phone" : href.startsWith("mailto:") ? "email" : "";
      if (!kind) return;
      window.gtag?.("event", "contact_click", { method: kind, page_path: window.location.pathname, link_text: a.textContent?.trim().slice(0, 60) });
      window.gtag?.("event", "generate_lead", { method: kind, page_path: window.location.pathname });
    }, { capture: true });
  }, []);

  useEffect(() => {
    if (!GA_ID || pathname.startsWith("/admin")) return;
    window.gtag?.("event", "page_view", { page_path: pathname, page_location: window.location.href, page_title: document.title });
  }, [pathname]);

  return null;
};
