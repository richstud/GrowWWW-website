import { useState } from "react";
import { INDICES, lotFor, todayIST } from "@/data/fno";
import { AutomateCta, NumField, ToolShell, inr, toolInput } from "./ui";
import { cn } from "@/lib/utils";

type Mode = "shares" | "fno";

/** How many shares or lots to trade so a stop-loss hit costs only the risk you chose. */
export default function PositionSizeCalculator() {
  const [mode, setMode] = useState<Mode>("fno");
  const [capital, setCapital] = useState<number | "">(500000);
  const [riskPct, setRiskPct] = useState<number | "">(1);
  const [entry, setEntry] = useState<number | "">(180);
  const [stop, setStop] = useState<number | "">(150);
  const [target, setTarget] = useState<number | "">(240);
  const [symbol, setSymbol] = useState("NIFTY");
  const [customLot, setCustomLot] = useState<number | "">(65);

  const today = todayIST();
  const idx = INDICES.find((x) => x.symbol === symbol);
  const lot = mode === "shares" ? 1 : idx ? lotFor(idx, today) : Number(customLot) || 0;
  const cap = Number(capital) || 0;
  const riskBudget = (cap * (Number(riskPct) || 0)) / 100;
  const perUnit = Math.abs((Number(entry) || 0) - (Number(stop) || 0));
  const perLot = perUnit * lot;
  const count = perLot > 0 ? Math.floor(riskBudget / perLot) : 0;
  const qty = count * lot;
  const actualRisk = qty * perUnit;
  const reward = target !== "" && entry !== "" ? Math.abs(Number(target) - Number(entry)) * qty : 0;
  const rr = actualRisk > 0 && reward > 0 ? reward / actualRisk : 0;
  const outlay = qty * (Number(entry) || 0);
  const valid = cap > 0 && perUnit > 0 && lot > 0;

  return (
    <ToolShell
      id="position-size"
      title="Position size calculator"
      result={
        <>
          <p className="text-sm text-muted-foreground">{mode === "shares" ? "Shares to buy or sell" : "Lots to trade"}</p>
          <p className="mt-2 font-display text-5xl leading-tight">{valid ? count.toLocaleString("en-IN") : "-"}</p>
          {mode === "fno" && valid && <p className="mt-1 text-sm text-muted-foreground">{qty.toLocaleString("en-IN")} units ({lot} per lot)</p>}
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div><dt className="text-muted-foreground">Risk budget</dt><dd className="mt-1 text-lg font-semibold">{inr(riskBudget)}</dd></div>
            <div><dt className="text-muted-foreground">Loss if stop hits</dt><dd className="mt-1 text-lg font-semibold">{inr(actualRisk)}</dd></div>
            <div><dt className="text-muted-foreground">Profit at target</dt><dd className="mt-1 text-lg font-semibold">{reward ? inr(reward) : "-"}</dd></div>
            <div><dt className="text-muted-foreground">Reward : risk</dt><dd className="mt-1 text-lg font-semibold">{rr ? `${rr.toFixed(2)} : 1` : "-"}</dd></div>
            <div className="col-span-2"><dt className="text-muted-foreground">{mode === "shares" ? "Capital needed (no leverage)" : "Premium paid if buying options"}</dt><dd className="mt-1 text-lg font-semibold">{inr(outlay)}</dd></div>
          </dl>
          {valid && count === 0 && (
            <p className="mt-4 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground">Even one {mode === "shares" ? "share" : "lot"} risks more than your budget. Widen the budget, tighten the stop or skip the trade.</p>
          )}
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            Ignores brokerage, taxes, slippage and gaps through your stop. For selling options, check margin with your broker. Not investment advice.
          </p>
          <AutomateCta tool="position size calculator" detail={`${riskPct}% risk per trade`} />
        </>
      }
    >
      <div className="flex gap-2" role="group" aria-label="What are you trading?">
        {([["fno", "F&O (lots)"], ["shares", "Shares"]] as const).map(([m, l]) => (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}
            className={cn("rounded-full border px-5 py-2 text-sm transition-colors", mode === m ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}>
            {l}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <NumField id="ps-capital" label="Trading capital" value={capital} onChange={setCapital} suffix="₹" />
        <NumField id="ps-risk" label="Risk per trade" value={riskPct} onChange={setRiskPct} suffix="%" hint="Many traders keep this at 0.5–2%." />
        <NumField id="ps-entry" label={mode === "fno" ? "Entry price (option premium or future)" : "Entry price"} value={entry} onChange={setEntry} suffix="₹" />
        <NumField id="ps-stop" label="Stop-loss price" value={stop} onChange={setStop} suffix="₹" />
        <NumField id="ps-target" label="Target price (optional)" value={target} onChange={setTarget} suffix="₹" />
        {mode === "fno" && (
          <div>
            <label htmlFor="ps-symbol" className="text-sm font-semibold">Contract</label>
            <select id="ps-symbol" className={cn(toolInput, "mt-2")} value={symbol} onChange={(e) => setSymbol(e.target.value)}>
              {INDICES.map((x) => <option key={x.symbol} value={x.symbol}>{x.symbol} (lot {lotFor(x, today)})</option>)}
              <option value="custom">Stock F&O: enter lot size</option>
            </select>
          </div>
        )}
        {mode === "fno" && symbol === "custom" && (
          <NumField id="ps-lot" label="Lot size" value={customLot} onChange={setCustomLot} step="1" />
        )}
      </div>
    </ToolShell>
  );
}
