/** Country for an international page, used to pre-fill WhatsApp messages and the enquiry form. */
const COUNTRIES: [RegExp, string][] = [
  [/-uk$/, "the UK"],
  [/-usa$/, "the USA"],
  [/australia-new-zealand$/, "Australia / New Zealand"],
  [/dubai-uae$/, "the UAE"],
  [/europe$/, "Europe"],
];

export const intlCountry = (pathname: string): string | null => {
  if (!pathname.startsWith("/international")) return null;
  return COUNTRIES.find(([re]) => re.test(pathname))?.[1] ?? "outside India";
};

export const intlWhatsAppMessage = (pathname: string): string | null => {
  const c = intlCountry(pathname);
  if (!c) return null;
  const where = c === "outside India" ? "outside India" : `in ${c}`;
  return pathname.includes("algo-trading")
    ? `Hi GrowWWW, I'm a trader ${where} and I want to automate my strategy. My platform/broker is: `
    : `Hi GrowWWW, I'm ${where} and I'd like to discuss a project: `;
};

/** Form options for visitors outside India. */
export const INTL_COUNTRIES = ["United Kingdom", "United States", "Canada", "Australia", "New Zealand", "United Arab Emirates", "Saudi Arabia", "Qatar", "Europe", "Other"];
export const INTL_BUDGETS = ["Not sure yet", "Under US$1,000", "US$1,000 – 3,000", "US$3,000 – 10,000", "US$10,000+"];
export const defaultFormCountry = (pathname: string): string => {
  const c = intlCountry(pathname);
  return (
    { "the UK": "United Kingdom", "the USA": "United States", "Australia / New Zealand": "Australia", "the UAE": "United Arab Emirates", Europe: "Europe" } as Record<string, string>
  )[c ?? ""] ?? "";
};
