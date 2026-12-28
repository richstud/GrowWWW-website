import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { INDICES, lotFor, todayIST } from "@/data/fno";
import { AutomateCta, NumField, inr, toolInput } from "./ui";
import { cn } from "@/lib/utils";

type Leg = { id: number; side: "buy" | "sell"; type: "CE" | "PE"; strike: number; premium: number; lots: number };

const STEP: Record<string, number> = { NIFTY: 50, BANKNIFTY: 100, FINNIFTY: 50, MIDCPNIFTY: 25, NIFTYNXT50: 100, SENSEX: 100 };
const SPOT: Record<string, number> = { NIFTY: 25800, BANKNIFTY: 64000, FINNIFTY: 28800, MIDCPNIFTY: 13800, NIFTYNXT50: 69000, SENSEX: 84500 };
let nextId = 1;
const leg = (side: Leg["side"], type: Leg["type"], strike: number, premium: number): Leg => ({ id: nextId++, side, type, strike, premium, lots: 1 });

// Example premiums only, scaled to the index level: the user should enter real ones from the option chain.
const PRESETS: Record<string, (s: number, st: number) => Leg[]> = {
  "Short straddle": (s, st) => [leg("sell", "CE", s, s * 0.0055), leg("sell", "PE", s, s * 0.0052)],
  "Short strangle": (s, st) => [leg("sell", "CE", s + 4 * st, s * 0.0022), leg("sell", "PE", s - 4 * st, s * 0.002)],
  "Iron condor": (s, st) => [leg("sell", "CE", s + 4 * st, s * 0.0022), leg("buy", "CE", s + 8 * st, s * 0.0007), leg("sell", "PE", s - 4 * st, s * 0.002), leg("buy", "PE", s - 8 * st, s * 0.0006)],
  "Bull call spread": (s, st) => [leg("buy", "CE", s, s * 0.0055), leg("sell", "CE", s + 4 * st, s * 0.0022)],
  "Long call": (s) => [leg("buy", "CE", s, s * 0.0055)],
  "Long put": (s) => [leg("buy", "PE", s, s * 0.0052)],
};
const round = (x: number) => Math.round(x * 20) / 20;

export default function OptionPayoffCalculator() {
  const today = todayIST();
  const [symbol, setSymbol] = useState("NIFTY");
  const [spot, setSpot] = useState<number | "">(SPOT.NIFTY);
  const [preset, setPreset] = useState("Short straddle");
  const [legs, setLegs] = useState<Leg[]>(() => PRESETS["Short straddle"](SPOT.NIFTY, STEP.NIFTY).map((l) => ({ ...l, premium: round(l.premium) })));
  const c = INDICES.find((x) => x.symbol === symbol)!;
  const lot = lotFor(c, today);
  const S = Number(spot) || 0;
  const [at, setAt] = useState<number | null>(null);

  const applyPreset = (name: string, sym = symbol, s = S) => {
    const st = STEP[sym];
    const atm = Math.round(s / st) * st;
    setPreset(name);
    setLegs(PRESETS[name](atm, st).map((l) => ({ ...l, premium: round(l.premium) })));
    setAt(null);
  };
  const changeSymbol = (sym: string) => {
    setSymbol(sym);
    setSpot(SPOT[sym]);
    applyPreset(preset, sym, SPOT[sym]);
  };
  const update = (id: number, patch: Partial<Leg>) => setLegs((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));

  const pnl = (price: number) =>
    legs.reduce((sum, l) => {
      const intrinsic = l.type === "CE" ? Math.max(price - l.strike, 0) : Math.max(l.strike - price, 0);
      const perUnit = l.side === "buy" ? intrinsic - l.premium : l.premium - intrinsic;
      return sum + perUnit * l.lots * lot;
    }, 0);

  const chart = useMemo(() => {
    if (!S || !legs.length) return null;
    const strikes = legs.map((l) => l.strike);
    const minK = Math.min(S, ...strikes), maxK = Math.max(S, ...strikes);
    const pad = Math.max(S * 0.025, (maxK - minK) * 0.75);
    const lo = Math.max(1, minK - pad), hi = maxK + pad;
    const N = 240;
    const pts = Array.from({ length: N + 1 }, (_, i) => {
      const x = lo + ((hi - lo) * i) / N;
      return { x, y: pnl(x) };
    });
    const ys = pts.map((p) => p.y);
    const maxY = Math.max(...ys), minY = Math.min(...ys);
    // Unlimited if the payoff keeps moving the same way past the chart edges.
    const slopeL = pnl(lo) - pnl(lo + 1), slopeR = pnl(hi + 1) - pnl(hi);
    const unlimitedProfit = slopeL > 1e-9 || slopeR > 1e-9;
    const unlimitedLoss = slopeL < -1e-9 || slopeR < -1e-9;
    const breakevens: number[] = [];
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      if ((a.y < 0 && b.y >= 0) || (a.y >= 0 && b.y < 0)) breakevens.push(a.x + ((0 - a.y) * (b.x - a.x)) / (b.y - a.y));
    }
    return { pts, lo, hi, maxY, minY, unlimitedProfit, unlimitedLoss, breakevens };
  }, [legs, S, lot]);

  const net = legs.reduce((s, l) => s + (l.side === "sell" ? 1 : -1) * l.premium * l.lots * lot, 0);
  const W = 640, H = 280, P = 8;
  const span = chart ? Math.max(Math.abs(chart.maxY), Math.abs(chart.minY), 1) : 1;
  const sx = (x: number) => (chart ? P + ((x - chart.lo) / (chart.hi - chart.lo)) * (W - 2 * P) : 0);
  const sy = (y: number) => H / 2 - (y / span) * (H / 2 - P);
  const path = chart ? chart.pts.map((p, i) => `${i ? "L" : "M"}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join("") : "";
  const atPrice = at ?? S;
  const atPnl = pnl(atPrice);

  return (
    <section id="option-payoff" className="px-4 py-16 md:py-20">
      <div className="container mx-auto max-w-7xl">
        <h2 className="font-display text-3xl md:text-4xl">Option payoff calculator</h2>
        <p className="mt-3 max-w-3xl text-sm text-muted-foreground">Profit or loss at expiry for any mix of calls and puts. The premiums below are only examples: enter the real ones from your broker's option chain.</p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="op-symbol" className="text-sm font-semibold">Index</label>
            <select id="op-symbol" className={cn(toolInput, "mt-2")} value={symbol} onChange={(e) => changeSymbol(e.target.value)}>
              {INDICES.map((x) => <option key={x.symbol} value={x.symbol}>{x.symbol} (lot {lotFor(x, today)})</option>)}
            </select>
          </div>
          <NumField id="op-spot" label="Spot price" value={spot} onChange={setSpot} hint="Enter the live price from your broker." />
          <div>
            <label htmlFor="op-preset" className="text-sm font-semibold">Strategy</label>
            <select id="op-preset" className={cn(toolInput, "mt-2")} value={preset} onChange={(e) => applyPreset(e.target.value)}>
              {Object.keys(PRESETS).map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>

        <div className="relative mt-6 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[640px] text-sm [&_input]:min-w-[6.5rem] [&_select]:min-w-[7rem]">
            <thead className="bg-card text-left text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-semibold">Buy / sell</th>
                <th className="px-3 py-2 font-semibold">Type</th>
                <th className="px-3 py-2 font-semibold">Strike</th>
                <th className="px-3 py-2 font-semibold">Premium</th>
                <th className="px-3 py-2 font-semibold">Lots</th>
                <th className="px-3 py-2"><span className="sr-only">Remove</span></th>
              </tr>
            </thead>
            <tbody>
              {legs.map((l, i) => (
                <tr key={l.id} className="border-t border-border">
                  <td className="px-3 py-2">
                    <select aria-label={`Leg ${i + 1} buy or sell`} className={toolInput} value={l.side} onChange={(e) => update(l.id, { side: e.target.value as Leg["side"] })}>
                      <option value="buy">Buy</option><option value="sell">Sell</option>
                    </select>
                  </td>
                  <td className="px-3 py-2">
                    <select aria-label={`Leg ${i + 1} call or put`} className={toolInput} value={l.type} onChange={(e) => update(l.id, { type: e.target.value as Leg["type"] })}>
                      <option value="CE">Call (CE)</option><option value="PE">Put (PE)</option>
                    </select>
                  </td>
                  <td className="px-3 py-2"><input aria-label={`Leg ${i + 1} strike`} type="number" className={toolInput} value={l.strike} step={STEP[symbol]} onChange={(e) => update(l.id, { strike: Number(e.target.value) })} /></td>
                  <td className="px-3 py-2"><input aria-label={`Leg ${i + 1} premium`} type="number" className={toolInput} value={l.premium} step="0.05" onChange={(e) => update(l.id, { premium: Number(e.target.value) })} /></td>
                  <td className="px-3 py-2"><input aria-label={`Leg ${i + 1} lots`} type="number" className={toolInput} value={l.lots} min={1} step={1} onChange={(e) => update(l.id, { lots: Math.max(1, Number(e.target.value) || 1) })} /></td>
                  <td className="px-3 py-2">
                    <button type="button" onClick={() => setLegs((ls) => ls.filter((x) => x.id !== l.id))} className="rounded-full p-2 text-muted-foreground hover:text-destructive" aria-label={`Remove leg ${i + 1}`}>
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button type="button" onClick={() => setLegs((ls) => [...ls, leg("buy", "CE", Math.round(S / STEP[symbol]) * STEP[symbol], round(S * 0.005))])} className="mt-3 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-primary">
          <Plus className="h-4 w-4" /> Add a leg
        </button>

        {chart && (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div className="rounded-2xl border border-border p-4">
              <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Payoff at expiry for ${preset} on ${symbol}`}>
                <defs>
                  <clipPath id="op-up"><rect x="0" y="0" width={W} height={H / 2} /></clipPath>
                  <clipPath id="op-down"><rect x="0" y={H / 2} width={W} height={H / 2} /></clipPath>
                </defs>
                <path d={`${path}L${sx(chart.hi)},${H / 2}L${sx(chart.lo)},${H / 2}Z`} fill="hsl(145 55% 45% / 0.25)" clipPath="url(#op-up)" />
                <path d={`${path}L${sx(chart.hi)},${H / 2}L${sx(chart.lo)},${H / 2}Z`} fill="hsl(0 70% 55% / 0.25)" clipPath="url(#op-down)" />
                <line x1={P} x2={W - P} y1={H / 2} y2={H / 2} stroke="currentColor" strokeOpacity="0.3" />
                <line x1={sx(S)} x2={sx(S)} y1={P} y2={H - P} stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 4" />
                <line x1={sx(atPrice)} x2={sx(atPrice)} y1={P} y2={H - P} stroke="hsl(38 65% 62%)" strokeOpacity="0.9" />
                <path d={path} fill="none" stroke="hsl(38 65% 62%)" strokeWidth="2.5" />
              </svg>
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>{Math.round(chart.lo).toLocaleString("en-IN")}</span>
                <span>Spot {S.toLocaleString("en-IN")} (dashed)</span>
                <span>{Math.round(chart.hi).toLocaleString("en-IN")}</span>
              </div>
              <label htmlFor="op-at" className="mt-5 block text-sm font-semibold">{symbol} at expiry: {Math.round(atPrice).toLocaleString("en-IN")} → <span className={atPnl >= 0 ? "text-[hsl(145_55%_50%)]" : "text-destructive"}>{atPnl >= 0 ? "+" : "−"}{inr(Math.abs(atPnl))}</span></label>
              <input id="op-at" type="range" className="mt-2 w-full accent-[hsl(38_65%_62%)]" min={Math.round(chart.lo)} max={Math.round(chart.hi)} step={STEP[symbol] / 5} value={Math.round(atPrice)} onChange={(e) => setAt(Number(e.target.value))} />
            </div>
            <div className="rounded-[1.75rem] border border-primary/40 bg-card p-7" aria-live="polite">
              <dl className="grid grid-cols-2 gap-5 text-sm">
                <div><dt className="text-muted-foreground">Max profit</dt><dd className="mt-1 text-xl font-semibold">{chart.unlimitedProfit ? "Unlimited" : inr(chart.maxY)}</dd></div>
                <div><dt className="text-muted-foreground">Max loss</dt><dd className="mt-1 text-xl font-semibold">{chart.unlimitedLoss ? "Unlimited" : inr(Math.abs(Math.min(chart.minY, 0)))}</dd></div>
                <div><dt className="text-muted-foreground">{net >= 0 ? "Premium received" : "Premium paid"}</dt><dd className="mt-1 text-xl font-semibold">{inr(Math.abs(net))}</dd></div>
                <div><dt className="text-muted-foreground">Breakeven</dt><dd className="mt-1 text-xl font-semibold">{chart.breakevens.length ? chart.breakevens.map((b) => Math.round(b).toLocaleString("en-IN")).join(" / ") : "-"}</dd></div>
              </dl>
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">Payoff at expiry only, before brokerage and taxes. Selling options needs margin and can lose more than the premium. Not investment advice.</p>
              <AutomateCta tool="option payoff calculator" detail={`${preset} on ${symbol}`} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
