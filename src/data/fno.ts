/**
 * F&O reference data for the free tools (/tools/...). Update this file when the exchanges change it.
 * Sources (checked 29 Dec 2026):
 *  - Index lot sizes: NSE circular NSE/FAOP/70616 (3 Oct 2025); NSE lot size file of 18 Dec 2026.
 *  - Sensex lot 20, rising to 25 for expiries from January 2027: BSE revision effective 30 Oct 2026.
 *  - 2027 trading holidays: NSE circulars NSE/CMTR/78111 and NSE/FAOP/78112 (22 Dec 2026).
 *  - Expiry days: NSE index options expire on Tuesdays, BSE on Thursdays (SEBI, from Sept 2025).
 *    If that day is a holiday, the expiry moves to the previous trading day.
 */
export const DATA_CHECKED = "29 December 2026";

export type IndexContract = {
  symbol: string;
  name: string;
  exchange: "NSE" | "BSE";
  /** Lot size, with an optional change from a given expiry date (YYYY-MM-DD). */
  lot: number;
  lotFrom?: { date: string; lot: number };
  expiryDay: 2 | 4; // 2 = Tuesday, 4 = Thursday
  weekly: boolean;
};

export const INDICES: IndexContract[] = [
  { symbol: "NIFTY", name: "Nifty 50", exchange: "NSE", lot: 65, expiryDay: 2, weekly: true },
  { symbol: "BANKNIFTY", name: "Nifty Bank", exchange: "NSE", lot: 30, expiryDay: 2, weekly: false },
  { symbol: "FINNIFTY", name: "Nifty Financial Services", exchange: "NSE", lot: 60, expiryDay: 2, weekly: false },
  { symbol: "MIDCPNIFTY", name: "Nifty Midcap Select", exchange: "NSE", lot: 120, expiryDay: 2, weekly: false },
  { symbol: "NIFTYNXT50", name: "Nifty Next 50", exchange: "NSE", lot: 25, expiryDay: 2, weekly: false },
  { symbol: "SENSEX", name: "BSE Sensex", exchange: "BSE", lot: 20, lotFrom: { date: "2027-01-01", lot: 25 }, expiryDay: 4, weekly: true },
];

/** Lot size that applies to a contract expiring on `day` (YYYY-MM-DD). */
export const lotFor = (c: IndexContract, day: string) => (c.lotFrom && day >= c.lotFrom.date ? c.lotFrom.lot : c.lot);

/** Weekday trading holidays (equity and F&O, NSE and BSE). */
export const HOLIDAYS: Record<string, string> = {
  "2026-12-25": "Christmas",
  "2027-01-26": "Republic Day",
  "2027-03-10": "Id-Ul-Fitr (Ramadan Eid)",
  "2027-03-22": "Holi",
  "2027-03-26": "Good Friday",
  "2027-04-14": "Dr. Baba Saheb Ambedkar Jayanti",
  "2027-04-15": "Shri Ram Navami",
  "2027-04-19": "Shri Mahavir Jayanti",
  "2027-05-17": "Bakri Id",
  "2027-06-16": "Muharram",
  "2027-10-29": "Diwali Laxmi Pujan (Muhurat trading only)",
};

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const isTradingDay = (d: Date) => d.getDay() !== 0 && d.getDay() !== 6 && !HOLIDAYS[iso(d)];
const prevTradingDay = (d: Date) => {
  const x = new Date(d);
  while (!isTradingDay(x)) x.setDate(x.getDate() - 1);
  return x;
};

export type Expiry = { date: string; scheduled: string; kind: "Weekly" | "Monthly"; moved?: string };

/** Expiries for one contract between two dates (inclusive), holiday-adjusted. */
export function expiries(c: IndexContract, from: string, to: string): Expiry[] {
  const out: Expiry[] = [];
  const start = new Date(from + "T00:00:00");
  const end = new Date(to + "T00:00:00");
  // Walk month by month; each month's last expiry weekday is the monthly expiry.
  const m = new Date(start.getFullYear(), start.getMonth(), 1);
  while (m <= end) {
    const days: Date[] = [];
    const d = new Date(m);
    while (d.getMonth() === m.getMonth()) {
      if (d.getDay() === c.expiryDay) days.push(new Date(d));
      d.setDate(d.getDate() + 1);
    }
    days.forEach((day, i) => {
      const monthly = i === days.length - 1;
      if (!monthly && !c.weekly) return;
      const actual = prevTradingDay(day);
      const a = iso(actual);
      if (a < from || a > to) return;
      out.push({ date: a, scheduled: iso(day), kind: monthly ? "Monthly" : "Weekly", moved: a !== iso(day) ? HOLIDAYS[iso(day)] : undefined });
    });
    m.setMonth(m.getMonth() + 1);
  }
  return out;
}

export const todayIST = () => iso(new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60000));
export const fmtDay = (day: string) =>
  new Date(day + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
