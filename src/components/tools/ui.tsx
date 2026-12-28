import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { useSiteContent, waLink } from "@/lib/content";
import { cn } from "@/lib/utils";

export const toolInput =
  "w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 md:text-sm";

export function NumField({ id, label, value, onChange, step = "any", suffix, hint }: {
  id: string; label: string; value: number | ""; onChange: (v: number | "") => void; step?: string; suffix?: string; hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      <div className="relative mt-2">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step={step}
          className={cn(toolInput, suffix && "pr-14")}
          value={value}
          onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
        />
        {suffix && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{suffix}</span>}
      </div>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function ToolShell({ id, title, children, result }: { id: string; title: string; children: ReactNode; result: ReactNode }) {
  return (
    <section id={id} className="px-4 py-16 md:py-20">
      <div className="container mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
          <div className="mt-8">{children}</div>
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[1.75rem] border border-primary/40 bg-card p-7 md:p-8" aria-live="polite">{result}</div>
        </div>
      </div>
    </section>
  );
}

/** "Want this automated?" button: opens WhatsApp with a message naming the tool. */
export function AutomateCta({ tool, detail }: { tool: string; detail?: string }) {
  const contact = useSiteContent("contact");
  const msg = `Hi GrowWWW, I used your ${tool}${detail ? ` (${detail})` : ""}. I'd like to automate my strategy. My broker is: `;
  return (
    <a
      href={waLink(contact.whatsapp, msg)}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
    >
      <MessageCircle className="h-4 w-4" /> Automate this on WhatsApp
    </a>
  );
}

export const inr = (n: number, d = 0) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
