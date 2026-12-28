import { useMemo, useState } from "react";
import { DATA_CHECKED, HOLIDAYS, INDICES, expiries, fmtDay, lotFor, todayIST } from "@/data/fno";
import { AutomateCta } from "./ui";
import { cn } from "@/lib/utils";

/** F&O lot sizes and a holiday-adjusted expiry calendar for Indian index options. */
export default function FnoCalendar() {
  const today = todayIST();
  const [symbol, setSymbol] = useState("NIFTY");
  const c = INDICES.find((x) => x.symbol === symbol)!;
  const list = useMemo(() => expiries(c, today, "2027-12-31"), [c, today]);
  const next = list[0];
  const daysTo = next ? Math.round((new Date(next.date + "T00:00:00").getTime() - new Date(today + "T00:00:00").getTime()) / 86400000) : 0;
  const holidays = Object.entries(HOLIDAYS).filter(([d]) => d >= today);

  return (
    <section id="fno-calendar" className="px-4 py-16 md:py-20">
      <div className="container mx-auto max-w-7xl">
        <h2 className="font-display text-3xl md:text-4xl">Index lot sizes</h2>
        <p className="mt-3 text-sm text-muted-foreground">Data checked {DATA_CHECKED} against NSE and BSE circulars. Exchanges revise lot sizes twice a year.</p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-card text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">Index</th>
                <th className="px-4 py-3 font-semibold">Exchange</th>
                <th className="px-4 py-3 font-semibold">Lot size</th>
                <th className="px-4 py-3 font-semibold">Expiry</th>
              </tr>
            </thead>
            <tbody>
              {INDICES.map((x) => (
                <tr key={x.symbol} className="border-t border-border">
                  <td className="px-4 py-3"><span className="font-semibold">{x.name}</span> <span className="text-muted-foreground">({x.symbol})</span></td>
                  <td className="px-4 py-3">{x.exchange}</td>
                  <td className="px-4 py-3 font-semibold">
                    {lotFor(x, today)}
                    {x.lotFrom && today < x.lotFrom.date && <span className="block text-xs font-normal text-muted-foreground">{x.lotFrom.lot} for expiries from {fmtDay(x.lotFrom.date)}</span>}
                  </td>
                  <td className="px-4 py-3">{x.weekly ? "Weekly and monthly" : "Monthly"}, {x.expiryDay === 2 ? "Tuesday" : "Thursday"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Expiry calendar</h2>
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Choose an index">
              {INDICES.map((x) => (
                <button
                  key={x.symbol}
                  type="button"
                  onClick={() => setSymbol(x.symbol)}
                  aria-pressed={symbol === x.symbol}
                  className={cn("rounded-full border px-4 py-2 text-sm transition-colors", symbol === x.symbol ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}
                >
                  {x.symbol}
                </button>
              ))}
            </div>
            <div className="mt-6 max-h-[32rem] overflow-y-auto rounded-2xl border border-border">
              <table className="w-full text-left text-sm">
                <thead className="sticky top-0 bg-card text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Expiry date</th>
                    <th className="px-4 py-3 font-semibold">Type</th>
                    <th className="px-4 py-3 font-semibold">Lot</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((e) => (
                    <tr key={e.date} className={cn("border-t border-border", e.kind === "Monthly" && "bg-primary/5")}>
                      <td className="px-4 py-2.5">
                        {fmtDay(e.date)}
                        {e.moved && <span className="block text-xs text-muted-foreground">Moved from {fmtDay(e.scheduled)} ({e.moved})</span>}
                      </td>
                      <td className="px-4 py-2.5">{e.kind}</td>
                      <td className="px-4 py-2.5">{lotFor(c, e.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[1.75rem] border border-primary/40 bg-card p-7 md:p-8" aria-live="polite">
              <p className="text-sm text-muted-foreground">Next {c.symbol} expiry</p>
              {next && (
                <>
                  <p className="mt-2 font-display text-4xl leading-tight">{fmtDay(next.date)}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {next.kind} · {daysTo === 0 ? "today" : daysTo === 1 ? "tomorrow" : `in ${daysTo} days`} · lot {lotFor(c, next.date)}
                  </p>
                </>
              )}
              <p className="mt-6 text-sm font-semibold">Market holidays ahead</p>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                {holidays.map(([d, n]) => (
                  <li key={d}>{fmtDay(d)}: {n}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Your bot should read expiries and lot sizes from the broker's instrument list each morning, not hard-code them. We build that in.
              </p>
              <AutomateCta tool="F&O lot size and expiry calendar" detail={c.symbol} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
