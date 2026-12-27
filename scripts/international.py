# International pages: Dubai/UAE page, algo pages per country, "online in your time zone" boxes.
# Run: python3 scripts/international.py (safe to re-run).
import json

P = "src/seo/seo.config.json"
TODAY = "2026-12-27"
WA = "+91 84540 75281"
d = json.load(open(P))
pages, site = d["pages"], d["site"]

site["regionAreas"]["ae"] = [{"@type": "Country", "name": n} for n in ["United Arab Emirates", "Saudi Arabia", "Qatar", "Oman"]]
if not any(a.get("name") == "United Arab Emirates" for a in site["serviceArea"]):
    site["serviceArea"].append({"@type": "Country", "name": "United Arab Emirates"})


def qa(*pairs):
    return [{"q": q, "a": a} for q, a in pairs]


HOURS = {
    "uk": ["Our hours are Monday to Friday, 8 AM to 8 PM India time.",
           "UK winter (GMT): 2:30 AM to 2:30 PM. UK summer (BST): 3:30 AM to 3:30 PM.",
           "Best time for a call: 9 AM to 2 PM UK time.",
           f"WhatsApp works free from the UK: {WA}. Messages sent after our hours are answered first thing next morning."],
    "usa": ["Our hours are Monday to Friday, 8 AM to 8 PM India time.",
            "US Eastern: 9:30 PM to 9:30 AM in winter, 10:30 PM to 10:30 AM in summer. US Pacific: 6:30 PM to 6:30 AM in winter.",
            "Best time for a call: 8 to 9:30 AM Eastern, or an evening call by appointment.",
            f"WhatsApp works free from the US: {WA}. Work moves forward while you sleep, with an update waiting in your morning."],
    "au": ["Our hours are Monday to Friday, 8 AM to 8 PM India time.",
           "Sydney and Melbourne: 1:30 PM to 1:30 AM in summer (AEDT), 12:30 PM to 12:30 AM in winter. Perth: 10:30 AM to 10:30 PM.",
           "Auckland: 3:30 PM to 3:30 AM in summer (NZDT), 2:30 PM to 2:30 AM in winter.",
           "Best time for a call: your afternoon.",
           f"WhatsApp works free from Australia and New Zealand: {WA}."],
    "ae": ["Our hours are Monday to Friday, 8 AM to 8 PM India time.",
           "UAE time: 6:30 AM to 6:30 PM, which covers your whole working day. India is only 1.5 hours ahead of Dubai.",
           "Best time for a call: any time in your working day.",
           f"WhatsApp is the fastest way to reach us from the UAE: {WA}."],
    "eu": ["Our hours are Monday to Friday, 8 AM to 8 PM India time.",
           "Central Europe: 3:30 AM to 3:30 PM in winter (CET), 4:30 AM to 4:30 PM in summer (CEST).",
           "Best time for a call: 9 AM to 3 PM your time.",
           f"WhatsApp works free from Europe: {WA}."],
}
REGION_PAGE = {
    "uk": "/international/software-development-company-uk",
    "usa": "/international/software-development-company-usa",
    "au": "/international/software-development-company-australia-new-zealand",
    "eu": "/international/software-development-company-europe",
}


def hours_section(key):
    return {"h2": "When we're online in your time zone", "bullets": HOURS[key]}


def add_hours(page, key):
    page["sections"] = [s for s in page["sections"] if s.get("h2") != "When we're online in your time zone"]
    i = next((n for n, s in enumerate(page["sections"]) if s.get("h2") == "How we work across time zones"), 0)
    page["sections"].insert(i + 1, hours_section(key))


for key, url in REGION_PAGE.items():
    add_hours(pages[url], key)

# ---------- Dubai / UAE software page ----------
DUBAI = "/international/software-development-company-dubai-uae"
pages[DUBAI] = {
    "topic": "region", "serviceBase": "/international",
    "title": "Software Development Company for Dubai & UAE Businesses | India Team | GrowWWW",
    "description": "Software, app and AI automation development for businesses in Dubai, Abu Dhabi and the UAE, from an Indian team working your hours. Projects from US$1,000 with a fixed quote. WhatsApp us.",
    "keywords": "software development company Dubai, app development company Dubai, software company UAE, offshore development India Dubai, AI automation Dubai, WhatsApp automation Dubai, website development Dubai, outsource software development UAE, algo trading developer Dubai",
    "h1": "Software Development for Dubai & UAE Businesses",
    "intro": "GrowWWW builds custom software, mobile apps, AI automation and algo trading tools for businesses in Dubai, Abu Dhabi and across the UAE. India is only 1.5 hours ahead of you, so our team works your full business day, and you can message us on WhatsApp whenever it suits you.",
    "service": "Software development for the UAE",
    "areaServed": "ae", "priority": 0.7, "formService": "Custom software / CRM",
    "sections": [
        {"h2": "What we build for clients in the UAE", "links": [
            {"to": "/services/software-solutions", "label": "Custom software and mobile apps", "text": "Booking apps, portals, dashboards, CRMs and internal tools for Android, iOS and the web."},
            {"to": "/services/automations", "label": "AI and WhatsApp automation", "text": "WhatsApp chatbots, lead follow-up, CRM automation and AI agents for sales and support."},
            {"to": "/international/algo-trading-developer-dubai-uae", "label": "Algo trading software", "text": "MT5 Expert Advisors, crypto bots, Interactive Brokers and TradingView automation."},
            {"to": "/services/web-design", "label": "Websites and online stores", "text": "Fast, mobile-first websites and e-commerce stores built to bring in enquiries."},
            {"to": "/services/digital-marketing", "label": "SEO and digital marketing", "text": "Google ranking, Google Business Profile and ads for UAE businesses."}]},
        {"h2": "How we work across time zones", "steps": [
            {"title": "WhatsApp or video call", "text": "Tell us what you need. We're online during your whole working day."},
            {"title": "Written scope and fixed quote", "text": "Features, milestones, timeline and price in writing, in USD or AED, before any work starts."},
            {"title": "Weekly demos", "text": "You see working software every week on a shared link."},
            {"title": "Daily updates on WhatsApp", "text": "Progress, questions and decisions in one chat, so nothing waits for a meeting."},
            {"title": "Launch and support", "text": "We deploy to your servers or a host you choose, hand over the code and stay on for support."}]},
        hours_section("ae"),
        {"h2": "Pricing", "paras": [
            "Projects start from US$1,000, and our hourly rate is under US$25. That's the same team and quality we deliver to clients in India, at a fraction of typical Dubai agency rates.",
            "Every project gets a fixed quote with the scope, milestones and timeline in writing before we start. Ask for the quote in USD or AED."]},
        {"h2": "Why UAE businesses work with GrowWWW", "bullets": [
            "Running since 2015, with offices in Mumbai, Navi Mumbai and Lucknow",
            "Same working day as the UAE, Monday to Friday",
            "One point of contact on WhatsApp for the whole project",
            "You own the code and every account we set up",
            "Fixed quotes, so the price doesn't change halfway through"]},
    ],
    "faqs": qa(
        ("Do you work with clients in Dubai and the UAE?", "Yes. We build software, apps, AI automation and algo trading tools for UAE businesses from our team in India, over WhatsApp, video calls and email."),
        ("How much does a project cost?", "Projects start from US$1,000 and our hourly rate is under US$25. After a call we send a fixed quote, in USD or AED, with the scope, milestones and timeline in writing."),
        ("What time do you work?", "Monday to Friday, 8 AM to 8 PM India time, which is 6:30 AM to 6:30 PM in the UAE. That covers your whole working day."),
        ("Who owns the code?", "You do. You get the source code and access to every account we set up."),
        ("What's the fastest way to reach you?", f"WhatsApp: {WA}. It's free from the UAE, and you'll usually hear back within your working day."),
    ),
    "related": ["/international/algo-trading-developer-dubai-uae", "/international/software-development-company-uk", "/international/white-label-development-for-agencies", "/international"],
    "published": TODAY, "updated": TODAY,
}

# ---------- Algo trading pages per country ----------
L = {
    "ibkr": {"to": "/algo-trading/interactive-brokers-api-developer", "label": "Interactive Brokers API", "text": "Python bots on the TWS API and IB Gateway."},
    "mt5": {"to": "/algo-trading/mt5-expert-advisor-developer", "label": "MT5 Expert Advisors", "text": "MQL5 EAs for forex, CFD, gold and index brokers."},
    "mt4": {"to": "/algo-trading/mt4-expert-advisor-developer", "label": "MT4 Expert Advisors", "text": "MQL4 EAs, or conversion of MT4 EAs to MT5."},
    "pine": {"to": "/algo-trading/pine-script-developer", "label": "Pine Script and TradingView", "text": "Indicators, strategies and alerts that place orders."},
    "pine2": {"to": "/algo-trading/pine-script-to-python-mt5-conversion", "label": "Pine Script to Python or MT5", "text": "Move a TradingView strategy into a bot of its own."},
    "ctrader": {"to": "/algo-trading/ctrader-cbot-developer", "label": "cTrader cBots", "text": "C# cBots and indicators for cTrader brokers."},
    "crypto": {"to": "/algo-trading/crypto-trading-bot-developer", "label": "Crypto trading bots", "text": "Bots for Binance, Bybit and other exchange APIs."},
    "qc": {"to": "/algo-trading/quantconnect-developer", "label": "QuantConnect", "text": "LEAN algorithms in Python or C#."},
    "alpaca": {"to": "/algo-trading/alpaca-trading-bot-developer", "label": "Alpaca API", "text": "Python bots for US stocks, options and crypto."},
    "tos": {"to": "/algo-trading/thinkorswim-thinkscript-developer", "label": "thinkorswim and Schwab API", "text": "thinkScript studies plus automated Schwab API bots."},
    "ts": {"to": "/algo-trading/tradestation-easylanguage-developer", "label": "TradeStation EasyLanguage", "text": "Strategies, indicators and TradeStation API bots."},
    "nt": {"to": "/algo-trading/ninjatrader-developer", "label": "NinjaTrader 8", "text": "NinjaScript indicators and automated futures strategies."},
    "bt": {"to": "/algo-trading/backtesting-software-development", "label": "Backtesting software", "text": "Test a strategy on years of data before it trades."},
}


def algo(slug, *, place, short, area, hours, links, markets, regulator, region_page, extra_kw):
    url = f"/international/algo-trading-developer-{slug}"
    return url, {
        "topic": "region", "serviceBase": "/international", "areaServed": area, "priority": 0.7,
        "formService": "Algo trading software",
        "title": f"Algo Trading Developer {short} | MT5, TradingView & API Trading Bots | GrowWWW",
        "description": f"Hire an algo trading developer for traders in {place}: custom trading bots, MT5 Expert Advisors, TradingView automation and broker API bots, backtested first. Fixed quote from US$1,000. WhatsApp us.",
        "keywords": f"algo trading developer {short}, hire algo trading developer {short}, trading bot developer {short}, algorithmic trading programmer {short}, MT5 EA developer {short}, Pine Script developer {short}, TradingView automation {short}, {extra_kw}",
        "h1": f"Algo Trading Developer for Traders in {place}",
        "intro": f"We turn trading strategies into software for traders in {place}: bots on your broker's API, MT5 Expert Advisors and TradingView automation, backtested before they trade, with your own risk limits. You deal with one developer team on WhatsApp.",
        "service": f"Algo trading development for {place}",
        "sections": [
            {"h2": "Quick answers", "qa": qa(
                (f"Can you build a trading bot for me in {place}?", "Yes. Send your entry, exit and risk rules, in plain words, a spreadsheet or a TradingView script. We code it, backtest it, run it in a demo account, then connect it to your live account."),
                ("How much does it cost?", "Custom bots start from US$1,000, confirmed in a fixed written quote after a free look at your strategy. Platform, data and server costs are separate."),
                ("Which platforms do you work with?", f"{markets} Tell us your broker and we'll confirm."),
                ("When can we talk?", hours),
            )},
            {"h2": "Platforms we build on", "links": [L[k] for k in links]},
            {"h2": "What every bot includes", "bullets": [
                "Your rules coded exactly, with no hidden logic",
                "Backtest report on past data before any real money",
                "Demo or paper trading before going live",
                "Position size, stop-loss, daily loss limit and a kill switch",
                "Alerts on Telegram or email for every trade",
                "Full source code, yours to keep"]},
            {"h2": "Please note", "paras": [
                f"We build software for your own trading account. We don't manage money, give trading advice or promise returns. If you trade for clients or run a fund, check what applies with {regulator}."]},
        ],
        "faqs": qa(
            ("Do I own the code?", "Yes. You get the full source code and any files needed to run the bot."),
            ("Can you fix or improve an existing EA or bot?", "Yes. Send the code and tell us what's wrong or what you want added; we quote the fix separately."),
            ("How do we stay in touch?", f"WhatsApp ({WA}) for quick questions and updates, plus video calls for demos."),
            ("Do you give trading tips or guarantee returns?", "No. We build and maintain the software; the strategy and decisions are yours, and trading always carries risk."),
        ),
        "related": [region_page, "/algo-trading/mt5-expert-advisor-developer", "/algo-trading/interactive-brokers-api-developer", "/international"],
        "published": TODAY, "updated": TODAY,
    }


ALGO = [
    algo("uk", place="the UK", short="UK", area="uk",
         hours="Monday to Friday, 3:30 AM to 3:30 PM UK summer time (2:30 AM to 2:30 PM in winter). Calls are easiest between 9 AM and 2 PM UK time.",
         links=["mt5", "mt4", "ibkr", "pine", "pine2", "ctrader", "crypto", "qc", "bt"],
         markets="MetaTrader 5 and 4, cTrader, Interactive Brokers, TradingView, QuantConnect and crypto exchange APIs.",
         regulator="the FCA", region_page=REGION_PAGE["uk"], extra_kw="EA programmer UK, forex trading bot UK, Interactive Brokers developer UK"),
    algo("usa", place="the USA", short="USA", area="us",
         hours="Our day runs 9:30 PM to 9:30 AM US Eastern (one hour later in summer). Calls are easiest early in your morning, or in your evening by appointment.",
         links=["ibkr", "alpaca", "tos", "ts", "nt", "pine", "pine2", "qc", "mt5", "bt"],
         markets="Interactive Brokers, Alpaca, Schwab and thinkorswim, TradeStation, NinjaTrader, TradingView, QuantConnect and MetaTrader 5.",
         regulator="the SEC, the CFTC or the NFA", region_page=REGION_PAGE["usa"], extra_kw="NinjaTrader developer USA, TradeStation programmer, Alpaca bot developer, futures trading bot developer"),
    algo("australia-new-zealand", place="Australia and New Zealand", short="Australia & NZ", area="au",
         hours="Our day runs 1:30 PM to 1:30 AM in Sydney summer time and 3:30 PM to 3:30 AM in Auckland, so your afternoon is the best time to talk.",
         links=["mt5", "mt4", "ctrader", "ibkr", "pine", "pine2", "crypto", "bt"],
         markets="MetaTrader 5 and 4, cTrader, Interactive Brokers, TradingView and crypto exchange APIs.",
         regulator="ASIC in Australia or the FMA in New Zealand", region_page=REGION_PAGE["au"], extra_kw="algo trading developer Australia, trading bot developer Sydney, EA developer Australia, algo trading developer New Zealand"),
    algo("dubai-uae", place="Dubai and the UAE", short="Dubai & UAE", area="ae",
         hours="Monday to Friday, 6:30 AM to 6:30 PM UAE time, which covers your whole working day.",
         links=["mt5", "mt4", "ctrader", "crypto", "ibkr", "pine", "pine2", "bt"],
         markets="MetaTrader 5 and 4, cTrader, Interactive Brokers, TradingView and crypto exchange APIs.",
         regulator="the relevant UAE regulator, such as the DFSA, the SCA or VARA", region_page=DUBAI, extra_kw="algo trading developer Dubai, EA developer Dubai, forex trading bot Dubai, crypto trading bot developer Dubai, gold trading EA"),
]
for url, cfg in ALGO:
    pages[url] = cfg

# Link each region page to its algo page; hub links.
for key, url in [("uk", REGION_PAGE["uk"]), ("usa", REGION_PAGE["usa"]), ("australia-new-zealand", REGION_PAGE["au"])]:
    sec = next(s for s in pages[url]["sections"] if s["h2"].startswith("Algo trading software for traders"))
    target = f"/international/algo-trading-developer-{key}"
    sec["links"] = [l for l in sec["links"] if l["to"] != target]
    sec["links"].insert(0, {"to": target, "label": "Hire an algo trading developer", "text": "Custom bots, EAs and TradingView automation, from US$1,000."})
    r = pages[url].setdefault("related", [])
    if DUBAI not in r:
        r.append(DUBAI)

hub = pages["/international"]
hub["description"] = "GrowWWW builds custom software, AI automation and algo trading tools for clients in the USA, UK, Europe, Australia, New Zealand and the UAE from our team in India."
hub["intro"] = hub["intro"].replace("We build custom software", "We build custom software")
regions = next(s for s in hub["sections"] if s["h2"] == "Choose your region")
if not any(l["to"] == DUBAI for l in regions["links"]):
    regions["links"].append({"to": DUBAI, "label": "Dubai and the UAE", "text": "Our team works your whole business day."})
hub["sections"] = [s for s in hub["sections"] if s["h2"] != "Algo trading developers by country"]
hub["sections"].insert(1, {"h2": "Algo trading developers by country", "links": [
    {"to": u, "label": c["h1"].replace("Algo Trading Developer for Traders in ", "Algo trading developer: "), "text": "Bots, EAs and TradingView automation from US$1,000."} for u, c in ALGO]})

json.dump(d, open(P, "w"), ensure_ascii=False, indent=2)
print("ok: Dubai page,", len(ALGO), "algo pages, hours on", len(REGION_PAGE), "region pages")
