# Week-2 algo pages: 7 strategy-type pages and 10 algo city pages.
# Run: python3 scripts/algo-week2.py (safe to re-run).
import json

P = "src/seo/seo.config.json"
TODAY = "2026-12-26"
FROM = "₹60,000"
BASE = "/services/algo-trading"

SEBI_LINE = ("Under SEBI's retail algo framework, in force for all brokers since 1 April 2026, orders through a broker API "
             "must come from a static IP registered with your broker. We host your bot on a cloud server with a fixed IP and "
             "help you register it. Read [static IP for algo trading](/algo-trading/static-ip-for-algo-trading).")

NO_TIPS = ("Do you give trading tips or guarantee returns?",
           "No. We build and maintain the software; the strategy and decisions are yours, and trading always carries risk.")


def qa(*pairs):
    return [{"q": q, "a": a} for q, a in pairs]


def strat(slug, *, title, description, keywords, h1, intro, service, quick, sections, faqs, related, priority=0.7):
    return f"/algo-trading/{slug}", {
        "title": title, "description": description, "keywords": keywords, "h1": h1, "intro": intro,
        "service": service, "topic": "platform", "serviceBase": BASE, "formService": "Algo trading software",
        "priority": priority,
        "sections": [{"h2": "Quick answers", "qa": qa(*quick)}] + sections,
        "faqs": qa(*faqs), "related": related, "published": TODAY, "updated": TODAY,
    }


STRATEGY = [
    strat("nifty-banknifty-options-algo-bot",
        title="Nifty & Bank Nifty Options Algo Bot Developer | Custom F&O Bots | GrowWWW",
        description=f"Custom Nifty and Bank Nifty options algo bots: time-based entries, strike selection by premium or delta, per-leg stop-loss, re-entry and Telegram alerts, on your own broker account. Bots from {FROM}.",
        keywords="Nifty options algo, Bank Nifty algo bot, Nifty options trading bot, BankNifty algo trading, Nifty 9:20 straddle algo, Sensex options algo, F&O algo bot India, index options automation",
        h1="Nifty & Bank Nifty Options Algo Bot",
        intro="We turn your Nifty, Bank Nifty and Sensex options strategy into a bot that enters, manages and exits trades on your own broker account, with hard risk limits and a Telegram message for every order.",
        service="Index Options Algo Bot Development",
        quick=[
            ("Can you automate my Nifty or Bank Nifty options strategy?",
             f"Yes. Share your rules: entry time or signal, strike selection, stop-loss, target and exit time. We code, backtest and paper trade it, then run it on your broker's API. Custom bots start from {FROM}."),
            ("Which expiries does the bot trade?",
             "Whatever your strategy needs. Expiry days and lot sizes change from time to time, so the bot reads them from the exchange's instrument list each day instead of hard-coding them."),
            ("Which brokers work?",
             "Zerodha, Dhan, Upstox, Angel One, Fyers, Shoonya, ICICI Breeze, Kotak Neo and other brokers with an official API."),
        ],
        sections=[
            {"h2": "Index options strategies we automate", "bullets": [
                "Time-based straddles and strangles (for example a 9:20 entry)",
                "Signal-based option buying from Supertrend, EMA or VWAP",
                "Strike selection by premium, delta or distance from spot (ATM, OTM, ITM)",
                "Per-leg and combined stop-loss, trailing stop and re-entry rules",
                "Hedge-first order placement to keep margin lower",
                "Exit at a fixed time, at a target, or at a daily loss limit"]},
            {"h2": "Built for how index options really trade", "paras": [
                "Large orders are split into slices within the exchange's freeze quantity, and multi-leg orders are checked for partial fills so the bot never leaves you with a naked leg by mistake.",
                SEBI_LINE]},
        ],
        faqs=[("Can I run the same strategy on Nifty and Sensex?", "Yes. The bot can trade NSE and BSE index options from one setup, with separate limits for each."),
              ("Can I test it before using real money?", "Yes. We backtest on past data, then paper trade live for a few weeks before going live."),
              NO_TIPS],
        related=["/algo-trading/option-selling-algo-bot", "/algo-trading/options-trading-bot-developer", "/algo-trading/backtesting-software-development", "/answers/algo-trading-software-price"],
        priority=0.8),

    strat("option-selling-algo-bot",
        title="Option Selling Algo Bot | Straddle, Strangle & Iron Condor Automation | GrowWWW",
        description=f"Option selling algo bots for Nifty, Bank Nifty and Sensex: short straddles, strangles, iron condors and credit spreads with hedges, adjustments and daily loss limits. Bots from {FROM}.",
        keywords="option selling algo, option selling bot, short straddle algo, short strangle bot, iron condor algo India, credit spread bot, theta decay strategy automation, option writing algo",
        h1="Option Selling Algo Bot",
        intro="Option selling needs discipline more than speed. We build bots that sell premium by your rules, buy the hedge first, adjust when the market moves and stop for the day when your loss limit is hit.",
        service="Option Selling Bot Development",
        quick=[
            ("Can you build an option selling bot?",
             f"Yes: short straddles, strangles, iron condors, iron flies and credit spreads on index or stock options, with your entry, adjustment and exit rules. Custom bots start from {FROM}."),
            ("How does the bot control risk?",
             "Hedges are bought before the short legs, every leg has a stop-loss, and the whole strategy has a daily loss limit and a kill switch you can trigger from Telegram."),
            ("Does it handle adjustments?",
             "Yes. Rolling a leg, shifting strikes, adding a hedge or closing one side are coded exactly as you define them, and every adjustment is backtested."),
        ],
        sections=[
            {"h2": "What we automate", "bullets": [
                "Short straddle and strangle with fixed-time or signal entries",
                "Iron condor and iron fly with defined risk",
                "Bull put and bear call credit spreads",
                "Adjustments by premium ratio, spot move or delta",
                "Move stop-loss to cost after one leg exits",
                "Margin check before every entry"]},
            {"h2": "Why plain rules matter here", "paras": [
                "Option selling looks steady until a big move. We backtest your rules on past expiries, including fast-moving days, so you can see the worst drawdown before any real money goes in.",
                SEBI_LINE]},
        ],
        faqs=[("Can the bot run on more than one account?", "Yes, on accounts you own or are authorised to trade, each with its own API and limits. Our multi-account trading software handles this."),
              ("Do I get the code?", "Yes. You pay for a custom build, so the code is yours."),
              NO_TIPS],
        related=["/algo-trading/nifty-banknifty-options-algo-bot", "/algo-trading/options-trading-bot-developer", "/algo-trading/static-ip-for-algo-trading", "/guides/algo-trading-software-cost-india"]),

    strat("supertrend-ema-strategy-bot",
        title="Supertrend & EMA Crossover Trading Bot | Indicator Strategy Automation | GrowWWW",
        description=f"Automate your Supertrend, EMA crossover, RSI or VWAP strategy: a bot that calculates the indicator on live data and places orders on Zerodha, Dhan, Upstox or Angel One. Bots from {FROM}.",
        keywords="Supertrend algo, Supertrend trading bot, EMA crossover bot, EMA crossover algo trading, RSI trading bot, VWAP strategy algo, indicator based trading bot, automate indicator strategy India",
        h1="Supertrend & EMA Strategy Trading Bot",
        intro="If your strategy is built on indicators such as Supertrend, EMA crossovers, RSI or VWAP, we can turn it into a bot that calculates them on live data and trades on your own broker account.",
        service="Indicator Strategy Bot Development",
        quick=[
            ("Can you automate my Supertrend or EMA crossover strategy?",
             f"Yes. The bot calculates the indicator on live candles, places the order when your condition is met, and manages the stop-loss and exit. Custom bots start from {FROM}."),
            ("Will the bot's signals match my TradingView chart?",
             "We match the indicator settings, candle timeframe and data source, then compare the bot's signals with your chart side by side before going live."),
            ("Can it trade stocks, futures and options?",
             "Yes. The same signal can trade the stock, the future, or an ATM or OTM option, depending on your rules."),
        ],
        sections=[
            {"h2": "Indicator strategies we automate", "bullets": [
                "Supertrend flips with ATR-based stop-loss",
                "EMA or SMA crossovers with a trend filter",
                "RSI, MACD and Bollinger Band rules",
                "VWAP and opening range breakouts",
                "Multi-timeframe confirmation (for example 15-minute trend, 5-minute entry)",
                "Signal on the index, trade in its options"]},
            {"h2": "Two ways to run it", "paras": [
                "Keep the signal in TradingView and send alerts to your own server, or let a Python bot calculate the indicator itself. The second needs no TradingView subscription and keeps everything in one place. See [TradingView automation](/algo-trading/tradingview-to-zerodha-dhan-automation).",
                SEBI_LINE]},
        ],
        faqs=[("Can you backtest my indicator strategy first?", "Yes. You see the trades, win rate and drawdown on past data before deciding to go live."),
              ("Can I change the settings later?", "Yes. Indicator periods, multipliers and risk limits are kept in a settings file you can edit."),
              NO_TIPS],
        related=["/algo-trading/pine-script-developer", "/algo-trading/tradingview-to-zerodha-dhan-automation", "/algo-trading/backtesting-software-development", "/algo-trading/nifty-banknifty-options-algo-bot"]),

    strat("copy-trading-multi-account-software",
        title="Copy Trading & Multi-Account Order Software for Indian Brokers | GrowWWW",
        description=f"Place one trade and copy it to several of your own or family accounts across Zerodha, Dhan, Upstox and Angel One, with per-account quantity and limits. Custom software from {FROM}.",
        keywords="copy trading software India, multi account trading software, trade copier Zerodha, multi broker order placement, family account trading automation, copy trade Dhan Upstox, basket order multiple accounts",
        h1="Copy Trading & Multi-Account Order Software",
        intro="Trade once and place the same order in several accounts at the same moment, across brokers, with a quantity and risk limit set for each account.",
        service="Multi-Account Trading Software Development",
        quick=[
            ("Can you build software to copy my trades to other accounts?",
             f"Yes. When you place a trade in the main account, or the bot generates a signal, the software sends matching orders to each linked account through that broker's official API. Custom builds start from {FROM}."),
            ("Can it work across different brokers?",
             "Yes. One account can be on Zerodha and another on Dhan or Upstox; each connects through its own API and static IP setup."),
            ("Can I trade for clients with it?",
             "Only if you hold the SEBI registration that allows it. Trading in other people's accounts is regulated; we build the software, and you make sure your use of it is permitted."),
        ],
        sections=[
            {"h2": "What it does", "bullets": [
                "Mirror orders from a master account or from a strategy signal",
                "Quantity per account: fixed lots, a multiplier or a share of capital",
                "Separate stop-loss and daily loss limit for each account",
                "One-click square-off across all accounts",
                "Daily login for every account before the market opens",
                "Telegram report showing fills and P&L per account"]},
            {"h2": "Who it suits", "paras": [
                "Traders running the same strategy in their own and family accounts, and SEBI-registered professionals who need reliable order placement across accounts they are authorised to manage.",
                SEBI_LINE]},
        ],
        faqs=[("How fast are the copied orders?", "Orders go out in parallel from a server in Mumbai, so the accounts are filled within moments of each other; exact fills depend on the market."),
              ("What happens if one account's order fails?", "You get a Telegram alert straight away, with the reason the broker gave, so you can act."),
              NO_TIPS],
        related=["/algo-trading/option-selling-algo-bot", "/algo-trading/static-ip-for-algo-trading", "/algo-trading/make-trading-bot-sebi-compliant", "/algo-trading/zerodha-kite-api-developer"]),

    strat("amibroker-afl-to-python-conversion",
        title="Amibroker AFL to Python Conversion | Move Your Strategy to a Python Bot | GrowWWW",
        description=f"Convert your Amibroker AFL strategy to a Python trading bot that runs on a cloud server and trades through your broker's API, with signals matched to your AFL. Custom bots from {FROM}.",
        keywords="AFL to Python, Amibroker to Python conversion, convert AFL to Python, Amibroker strategy Python bot, AFL code conversion, Amibroker auto trading alternative",
        h1="Amibroker AFL to Python Conversion",
        intro="Your AFL strategy works, but it ties you to a Windows PC and a bridge. We convert it to a Python bot that runs on a cloud server and trades directly through your broker's API.",
        service="AFL to Python Conversion",
        quick=[
            ("Can you convert my Amibroker AFL to Python?",
             f"Yes. We rewrite the AFL logic in Python, check that the Python signals match your Amibroker signals on the same data, then connect it to your broker. Custom bots start from {FROM}."),
            ("Why move from AFL to Python?",
             "A Python bot runs on a cloud server with a static IP, as SEBI's 2026 rules require for API orders, and doesn't need your PC or a third-party bridge to stay on."),
            ("Will the results be the same?",
             "We compare signals bar by bar on the same history and explain any difference, such as how Amibroker handles the last candle, before going live."),
        ],
        sections=[
            {"h2": "What the conversion includes", "steps": [
                {"title": "Read your AFL", "text": "We go through the logic with you and list every rule, filter and setting."},
                {"title": "Rewrite in Python", "text": "Indicators and conditions coded in Python on the same timeframe."},
                {"title": "Match the signals", "text": "Python and Amibroker signals compared on the same data."},
                {"title": "Connect the broker", "text": "Orders through your broker's official API, with risk limits."},
                {"title": "Paper trade, then go live", "text": "A few weeks of paper trading before real money."}]},
            {"h2": "Prefer to stay on Amibroker?", "paras": [
                "That's fine too. We also write and fix AFL code and connect Amibroker signals to brokers. See [Amibroker AFL developer](/algo-trading/amibroker-afl-developer).",
                SEBI_LINE]},
        ],
        faqs=[("Do I need to share my AFL code?", "Yes, to convert it. We use it only to build your software and don't share it."),
              ("Can you convert AFL to Pine Script as well?", "Yes, if you want the strategy on TradingView charts too."),
              NO_TIPS],
        related=["/algo-trading/amibroker-afl-developer", "/algo-trading/pine-script-to-python-mt5-conversion", "/algo-trading/backtesting-software-development", "/algo-trading/vps-cloud-server-for-algo-trading"]),

    strat("pine-script-to-python-mt5-conversion",
        title="Pine Script to Python or MT5 Conversion | TradingView Strategy to Bot | GrowWWW",
        description=f"Convert your TradingView Pine Script strategy to a Python trading bot for Indian brokers, or to an MT5 Expert Advisor (MQL5), with signals matched to your chart. Custom bots from {FROM}.",
        keywords="Pine Script to Python, convert Pine Script to Python, Pine Script to MT5, Pine Script to MQL5, TradingView strategy to Python bot, Pine Script conversion service, Pine to MT4 EA",
        h1="Pine Script to Python or MT5 Conversion",
        intro="Move your TradingView strategy off alerts and into a bot of its own: Python for Indian brokers, or an MT5 Expert Advisor for forex and CFD brokers, with the signals checked against your chart.",
        service="Pine Script Conversion",
        quick=[
            ("Can you convert my Pine Script strategy to Python?",
             f"Yes. We rewrite the logic in Python, compare its signals with your TradingView chart on the same data, and connect it to your broker's API. Custom bots start from {FROM}."),
            ("Can you convert Pine Script to MT5 or MT4?",
             "Yes. We write it as an MQL5 Expert Advisor (or MQL4 for MT4) and test it in the MetaTrader Strategy Tester."),
            ("Why not keep using TradingView alerts?",
             "Alerts work well for many traders. A standalone bot removes the dependency on alerts and webhooks, and can use data and position checks TradingView alerts can't see."),
        ],
        sections=[
            {"h2": "What we convert", "bullets": [
                "Pine Script v4, v5 and v6 strategies and indicators",
                "Entries, exits, stop-loss and take-profit logic",
                "request.security multi-timeframe calls",
                "Custom indicators written in Pine",
                "Position sizing and pyramiding rules",
                "Session and time filters"]},
            {"h2": "Matching the chart", "paras": [
                "Pine Script runs on closed bars, intrabar or on every tick, depending on settings. We confirm how your strategy fires and match it, then show you both sets of signals side by side.",
                SEBI_LINE]},
        ],
        faqs=[("Do I keep my Pine Script?", "Yes. You can keep using it on TradingView alongside the new bot."),
              ("Can you add features during conversion?", "Yes, such as a daily loss limit, re-entry rules or Telegram alerts."),
              NO_TIPS],
        related=["/algo-trading/pine-script-developer", "/algo-trading/mt5-expert-advisor-developer", "/algo-trading/amibroker-afl-to-python-conversion", "/algo-trading/tradingview-to-zerodha-dhan-automation"]),

    strat("excel-to-algo-trading-automation",
        title="Excel to Algo Trading: Automate Your Excel Trading Strategy | GrowWWW",
        description=f"Trading from an Excel sheet? We turn your formulas and rules into a Python bot that reads live prices and trades on your broker's API, or connect your sheet to live orders. Custom bots from {FROM}.",
        keywords="Excel algo trading, Excel to algo trading, automate Excel trading strategy, Excel trading bot India, Excel to Python trading, live market data in Excel, Zerodha Excel automation",
        h1="Excel to Algo Trading Automation",
        intro="Many good strategies live in an Excel sheet. We take your formulas and rules and turn them into a bot that reads live prices, decides like your sheet does and places the orders for you.",
        service="Excel Strategy Automation",
        quick=[
            ("Can you automate my Excel trading strategy?",
             f"Yes. Send the sheet and tell us how you use it. We turn the formulas into code, check the results match your sheet, and connect it to your broker's API. Custom bots start from {FROM}."),
            ("Do I have to stop using Excel?",
             "No. The bot can write its trades and P&L back to a Google Sheet or Excel file, so you keep the view you're used to."),
            ("Why not just run Excel with a broker plug-in?",
             "Excel on a home PC can freeze, update or lose its connection mid-trade. A bot on a cloud server with a static IP is steadier and meets SEBI's 2026 rules for API orders."),
        ],
        sections=[
            {"h2": "What we can take from your sheet", "bullets": [
                "Entry and exit conditions written as formulas",
                "Position sizing and capital rules",
                "Watchlists and scanners",
                "Option chain calculations and strike selection",
                "Daily P&L and trade journal",
                "Lookup tables and manual overrides"]},
            {"h2": "How it works", "steps": [
                {"title": "Walk us through the sheet", "text": "We note every formula and the order you use them in."},
                {"title": "Code the rules", "text": "The logic is rewritten in Python and checked against your sheet."},
                {"title": "Connect the broker", "text": "Live data and orders through your broker's official API."},
                {"title": "Paper trade", "text": "The bot runs without real orders while you compare it to your sheet."},
                {"title": "Go live", "text": "Real orders, with a trade log written back to your sheet."}]},
        ],
        faqs=[("Is my sheet kept private?", "Yes. We use it only to build your software and don't share it."),
              ("Can you also build a dashboard?", "Yes, a simple web dashboard for positions, P&L and on/off controls."),
              NO_TIPS],
        related=["/algo-trading/backtesting-software-development", "/algo-trading/zerodha-kite-api-developer", "/algo-trading/vps-cloud-server-for-algo-trading", "/answers/algo-trading-software-price"]),
]


# ---------- City pages ----------
BROKERS_A = "Zerodha Kite Connect, Upstox, Angel One SmartAPI, Dhan, Fyers and other brokers with an official API, plus Interactive Brokers and crypto exchanges."


def city(slug, name, *, areas, industries, intro, extra_faq=None, h1_suffix="traders"):
    url = f"/algo-trading-software-developer-{slug}"
    faqs = [
        {"q": f"Can you build a trading bot for my strategy in {name}?",
         "a": f"Yes. Share your entry, exit and risk rules, in plain words, Excel or as a TradingView indicator, and we write, backtest and deploy them on your broker's API. Custom bots start from {FROM}."},
        {"q": f"You don't have an office in {name}. How do we work together?",
         "a": f"We work with {name} clients over video calls, WhatsApp and screen-sharing, from our teams in Mumbai, Navi Mumbai and Lucknow. You get the same fixed quote, weekly progress updates and support as local clients."},
        {"q": "Which brokers do you work with?", "a": BROKERS_A},
    ]
    if extra_faq:
        faqs.append({"q": extra_faq[0], "a": extra_faq[1]})
    faqs.append({"q": NO_TIPS[0], "a": NO_TIPS[1]})
    return url, {
        "title": f"Algo Trading Software Developer in {name} | Trading Bots from ₹60K | GrowWWW",
        "description": f"Algo trading software developer for {name} traders: custom bots on Zerodha, Dhan, Upstox and Angel One APIs, TradingView automation, backtesting and SEBI-ready static IP setup. Bots from {FROM}.",
        "keywords": f"algo trading software developer {name}, algo trading developer in {name}, algorithmic trading software {name}, trading bot developer {name}, Zerodha API developer {name}, TradingView automation {name}, options trading bot {name}, Python trading bot {name}, algo trading {name}",
        "h1": f"Algo trading software developer for {name} {h1_suffix}",
        "intro": intro,
        "city": name, "remote": True, "areas": areas, "industries": industries,
        "service": "Algo Trading Software Development", "serviceBase": BASE, "formService": "Algo trading software",
        "faqs": faqs, "priority": 0.7,
    }


CITIES = [
    city("jaipur", "Jaipur",
        areas=["Malviya Nagar", "Vaishali Nagar", "C-Scheme", "Mansarovar", "Raja Park", "Tonk Road", "Jagatpura", "Sitapura"],
        industries=["Full-time F&O traders", "Business owners who trade alongside their business", "Sub-brokers and authorised persons", "Analysts who want their calls automated", "Crypto traders"],
        intro="For Jaipur traders we turn trading rules into bots on official broker APIs: strategy coded and backtested, TradingView alerts automated, and every order reported on Telegram."),
    city("indore", "Indore",
        areas=["Vijay Nagar", "Palasia", "AB Road", "Bhawarkua", "Scheme 54", "Sapna Sangeeta", "Rau", "Super Corridor"],
        industries=["Active intraday and options traders", "Trading teams and small prop desks", "Traders moving from Excel to code", "Educators who want to automate their strategies", "Crypto traders"],
        intro="Indore has one of India's busiest trading communities. We build bots for Indore traders on official broker APIs, with backtesting, risk limits and a Telegram message for every order."),
    city("surat", "Surat",
        areas=["Adajan", "Vesu", "Athwa", "Piplod", "Citylight", "Ring Road", "Varachha", "Katargam"],
        industries=["Diamond and textile business owners who trade", "Full-time F&O traders", "Family offices trading several accounts", "Traders automating chart indicators", "Crypto traders"],
        intro="For Surat traders and business families we build trading bots on official broker APIs, including software that places one trade across several family accounts, with risk limits and Telegram alerts.",
        extra_faq=("Can the bot trade in several family accounts?",
                   "Yes, in accounts you own or are authorised to trade, each through its own broker API with its own limits.")),
    city("kochi", "Kochi",
        areas=["Kakkanad", "Infopark", "Edappally", "Kaloor", "Vyttila", "Panampilly Nagar", "Marine Drive", "Aluva"],
        industries=["IT professionals who trade on the side", "Full-time options traders", "Small trading teams", "Traders automating TradingView strategies", "Crypto traders"],
        intro="For Kochi traders we build bots that run on a cloud server and trade through your broker's API while you're at work, with backtesting first and a Telegram alert for every order."),
    city("chandigarh", "Chandigarh",
        areas=["Sector 17", "Sector 35", "IT Park", "Industrial Area", "Mohali", "Panchkula", "Zirakpur", "Manimajra"],
        industries=["Full-time and part-time F&O traders", "Business owners who trade", "Small trading teams in the Tricity", "Traders moving from Amibroker or Excel to Python", "Crypto traders"],
        intro="For traders across Chandigarh, Mohali and Panchkula we build bots on official broker APIs: strategy coded and backtested, TradingView alerts automated, and every order on Telegram.",
        h1_suffix="and Tricity traders"),
    city("nagpur", "Nagpur",
        areas=["Dharampeth", "Sitabuldi", "Civil Lines", "Ramdaspeth", "Sadar", "Manish Nagar", "Wardha Road", "MIHAN"],
        industries=["Full-time F&O traders", "Professionals who trade on the side", "Analysts and educators", "Traders automating chart indicators", "Crypto traders"],
        intro="For Nagpur traders we turn rules into trading bots on official broker APIs, with backtesting before real money, strict risk limits and Telegram alerts. We work in English, Hindi and Marathi."),
    city("vadodara", "Vadodara",
        areas=["Alkapuri", "Akota", "Gotri", "Sayajigunj", "Manjalpur", "Vasna Road", "Fatehgunj", "Karelibaug"],
        industries=["Full-time F&O traders", "Business owners who trade", "Family accounts traded together", "Traders automating TradingView strategies", "Crypto traders"],
        intro="For Vadodara traders we build bots on official broker APIs: your strategy coded and backtested, TradingView alerts turned into orders, and every trade reported on Telegram."),
    city("coimbatore", "Coimbatore",
        areas=["RS Puram", "Gandhipuram", "Peelamedu", "Saibaba Colony", "Race Course", "Saravanampatti", "Singanallur", "Avinashi Road"],
        industries=["Business owners who trade alongside their business", "Full-time options traders", "IT professionals who trade on the side", "Traders moving from Excel to code", "Crypto traders"],
        intro="For Coimbatore traders we build bots that run on a cloud server and trade through your broker's API, with backtesting, daily loss limits and a Telegram message for every order."),
    city("bhopal", "Bhopal",
        areas=["MP Nagar", "Arera Colony", "New Market", "Kolar Road", "Hoshangabad Road", "Shahpura", "Bairagarh", "Ayodhya Bypass"],
        industries=["Full-time and part-time F&O traders", "Professionals who trade on the side", "Analysts who want their calls automated", "Traders automating chart indicators", "Crypto traders"],
        intro="For Bhopal traders we turn trading rules into bots on official broker APIs: coded, backtested and paper traded first, then live with risk limits and Telegram alerts."),
    city("kanpur", "Kanpur",
        areas=["Swaroop Nagar", "Civil Lines", "Kakadeo", "Kidwai Nagar", "Govind Nagar", "Arya Nagar", "Mall Road", "Kalyanpur"],
        industries=["Business owners who trade", "Full-time F&O traders", "Traders moving from Excel or Amibroker to Python", "Analysts and educators", "Crypto traders"],
        intro="For Kanpur traders we build bots on official broker APIs, with backtesting, risk limits and Telegram alerts, supported by our Lucknow team nearby.",
        extra_faq=("Can we meet in person?",
                   "Our Lucknow team is close by, so an in-person meeting can be arranged when needed. Most of the work happens over video calls and WhatsApp.")),
]

ALGO_CITIES = [{"city": c[1]["city"], "slug": c[0].rsplit("-", 1)[-1]} for c in CITIES]

d = json.load(open(P))
for url, cfg in STRATEGY + CITIES:
    d["pages"][url] = cfg
d["site"]["algoCities"] = ALGO_CITIES

# Link the strategy pages from the algo service page and related pages.
svc = d["pages"][BASE]
svc.setdefault("related", [])
for u in ["/algo-trading/nifty-banknifty-options-algo-bot", "/algo-trading/option-selling-algo-bot", "/algo-trading/copy-trading-multi-account-software"]:
    if u not in svc["related"]:
        svc["related"].append(u)
links = {
    "/algo-trading/options-trading-bot-developer": ["/algo-trading/nifty-banknifty-options-algo-bot", "/algo-trading/option-selling-algo-bot"],
    "/algo-trading/amibroker-afl-developer": ["/algo-trading/amibroker-afl-to-python-conversion"],
    "/algo-trading/pine-script-developer": ["/algo-trading/pine-script-to-python-mt5-conversion", "/algo-trading/supertrend-ema-strategy-bot"],
    "/algo-trading/mt5-expert-advisor-developer": ["/algo-trading/pine-script-to-python-mt5-conversion"],
    "/algo-trading/backtesting-software-development": ["/algo-trading/excel-to-algo-trading-automation"],
}
for page, add in links.items():
    r = d["pages"][page].setdefault("related", [])
    for u in add:
        if u not in r:
            r.append(u)

json.dump(d, open(P, "w"), ensure_ascii=False, indent=2)
print(len(STRATEGY), "strategy pages;", len(CITIES), "city pages")
