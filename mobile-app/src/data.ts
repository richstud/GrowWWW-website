// Content for the GrowWWW app. Kept in step with growwww.in.

export const CONTACT = {
  phone: "+91 84540 75281",
  phoneHref: "tel:+918454075281",
  whatsapp: "https://wa.me/918454075281?text=" + encodeURIComponent("Hi GrowWWW, I found you through your app. I'd like to discuss a project."),
  email: "support@growwww.in",
  site: "https://www.growwww.in",
  hours: "Mon–Fri, 8 AM – 8 PM IST",
  mapsUrl: "https://maps.google.com/?cid=3302399141880285139",
  reviewUrl: "https://g.page/r/CdNHVM6FetQtEBM/review",
};

export const OFFICES = [
  { city: "Navi Mumbai", line: "Bema Office Complex, D-3088, Sector AWC, Kalamboli, Panvel, Maharashtra 410218", map: CONTACT.mapsUrl },
  { city: "Mumbai", line: "503, New Anant Bhavan, Masjid Bunder, Mumbai, Maharashtra", map: "https://www.google.com/maps/search/?api=1&query=503%20New%20Anant%20Bhavan%2C%20Masjid%20Bunder%2C%20Mumbai" },
  { city: "Lucknow", line: "Triveni Nagar, Aliganj, Lucknow, Uttar Pradesh", map: "https://www.google.com/maps/search/?api=1&query=Triveni%20Nagar%2C%20Aliganj%2C%20Lucknow" },
];

export const SOCIALS = [
  { label: "YouTube", href: "https://www.youtube.com/@GrowWWWonline" },
  { label: "Instagram", href: "https://www.instagram.com/growwwwonline/" },
  { label: "Facebook", href: "https://www.facebook.com/growwww" },
];

export type Service = {
  id: string;
  name: string;
  formService: string; // matches the website form's service list
  short: string;
  intro: string;
  items: string[];
  link: string;
};

export const SERVICES: Service[] = [
  {
    id: "web",
    name: "Websites",
    formService: "Website design & development",
    short: "Fast, mobile-first business websites and online stores.",
    intro: "Business websites, e-commerce stores and landing pages that load fast, read well on a phone and are built for Google from day one.",
    items: ["Business and portfolio websites", "E-commerce stores with payments", "Landing pages for ads", "Redesigns and speed fixes", "Hosting, domain and email set-up in your name"],
    link: "/services/web-design",
  },
  {
    id: "apps",
    name: "Apps & software",
    formService: "Mobile app (Android / iOS)",
    short: "Android and iOS apps, web apps, CRMs and custom software.",
    intro: "Apps and software built around how your business actually works, from a customer app to the internal tools your team uses every day.",
    items: ["Android and iOS apps (Flutter, native, hybrid)", "Web applications and portals", "CRM, billing and inventory software", "Admin panels and dashboards", "Play Store and App Store publishing"],
    link: "/services/software-solutions",
  },
  {
    id: "automation",
    name: "AI & automation",
    formService: "AI & business automation",
    short: "Chatbots, AI agents and workflows that run on their own.",
    intro: "Let software handle the repetitive work: capturing enquiries, following up, updating sheets and sending reports, so your team can focus on customers.",
    items: ["WhatsApp and website chatbots", "Lead capture and follow-up automation", "Google Sheets, CRM and email workflows", "Document and data extraction", "Daily and weekly reports sent automatically"],
    link: "/services/automations",
  },
  {
    id: "marketing",
    name: "Digital marketing",
    formService: "SEO & Google ranking",
    short: "SEO, Google Business Profile, ads and social media.",
    intro: "Marketing measured in enquiries, not likes: get found on Google and Maps, run ads that pay for themselves, and keep your social pages active.",
    items: ["SEO and local SEO", "Google Business Profile optimisation", "Google and Meta ads", "Social media management", "Monthly reports from Search Console and Analytics"],
    link: "/services/digital-marketing",
  },
  {
    id: "algo",
    name: "Algo trading software",
    formService: "Algo trading software",
    short: "Custom trading bots for Indian and global brokers.",
    intro: "Your strategy, coded exactly as you trade it, backtested and run with strict risk limits. We are coders for hire: you own the code and it trades only your account.",
    items: ["Zerodha, Dhan, Upstox and Angel One automation", "TradingView alerts to broker orders", "Pine Script, Amibroker AFL and MT5 EAs", "Options bots and backtesting", "Cloud hosting with a static IP"],
    link: "/services/algo-trading",
  },
];

export const ALGO_PLATFORMS = [
  { name: "Zerodha Kite Connect", text: "Python bots with live data, GTT orders, risk limits and Telegram alerts.", link: "/algo-trading/zerodha-kite-api-developer" },
  { name: "TradingView to broker", text: "Webhook server that turns your TradingView alert into a real order on Zerodha, Dhan, Upstox or Angel One.", link: "/algo-trading/tradingview-to-zerodha-dhan-automation" },
  { name: "Pine Script", text: "Custom TradingView indicators, strategies, backtests and alerts.", link: "/algo-trading/pine-script-developer" },
  { name: "Amibroker AFL", text: "Systems, scanners, backtests and optimisation, with signals sent to your broker.", link: "/algo-trading/amibroker-afl-developer" },
  { name: "MT5 Expert Advisors", text: "Custom MQL5 EAs, indicators and scripts, tested and hosted on a VPS.", link: "/algo-trading/mt5-expert-advisor-developer" },
  { name: "Interactive Brokers", text: "Python bots on the TWS API and IB Gateway for global stocks, options, futures and forex.", link: "/algo-trading/interactive-brokers-api-developer" },
  { name: "Options bots", text: "NIFTY, BANKNIFTY and stock options: straddles, spreads, hedges and adjustments.", link: "/algo-trading/options-trading-bot-developer" },
  { name: "Backtesting software", text: "Python backtests with brokerage, taxes and slippage, and clear reports.", link: "/algo-trading/backtesting-software-development" },
];

export const ALGO_STEPS = [
  { t: "Write down the rules", d: "Entry, exit, stop loss, position size and timing, agreed in writing before any code." },
  { t: "Backtest", d: "Run on historical data with real costs, so you see how it would have behaved." },
  { t: "Paper trade", d: "Live market, no money at risk, until the results match the backtest." },
  { t: "Go live with limits", d: "Daily loss limits, order checks and alerts on your phone. You own the code." },
];

export const PROCESS = [
  { t: "Free call", d: "Tell us what you need. We reply within one working day." },
  { t: "Clear quote", d: "Scope, timeline and milestones in writing. You pay per milestone." },
  { t: "Build and review", d: "You see progress every week and test it yourself." },
  { t: "Launch and support", d: "Everything is set up in your name. We stay on for support." },
];

export const BUDGETS = ["Not sure yet", "Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2 lakh", "₹2 lakh+", "International (USD)"];

export const FORM_SERVICES = [
  "Website design & development",
  "E-commerce website",
  "Mobile app (Android / iOS)",
  "Custom software / CRM",
  "AI & business automation",
  "Algo trading software",
  "SEO & Google ranking",
  "Google / Meta ads",
  "Social media marketing",
  "Free website & Google audit",
  "Something else",
];

export const SUPABASE = {
  url: "https://aryvikihjbpedoytwkxc.supabase.co",
  // Public (publishable) key, the same one the website uses. Row-level security protects the data.
  key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFyeXZpa2loamJwZWRveXR3a3hjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQzMjU1NTQsImV4cCI6MjEwOTkwMTU1NH0.m6dBIE2wRwfAhbe9Hii-6CGIUn-YSAA8jSzrkZpn5io",
};
