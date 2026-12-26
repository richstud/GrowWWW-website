# Week-1 algo pages: 8 broker pages, 4 SEBI-rule pages, quick answers + titles for page-2 algo pages,
# and the ₹60,000 starting price. Run: python3 scripts/algo-week1.py (safe to re-run).
import json

P = "src/seo/seo.config.json"
TODAY = "2026-12-26"
FROM = "₹60,000"
BASE = "/services/algo-trading"

SEBI_LINE = ("Under SEBI's retail algo framework, in force for all brokers since 1 April 2026, orders through a broker API "
             "must come from a static IP registered with your broker. We host your bot on a cloud server with a fixed IP and "
             "help you register it, so it runs even when your computer is off. Read [static IP for algo trading](/algo-trading/static-ip-for-algo-trading).")


def qa(*pairs):
    return [{"q": q, "a": a} for q, a in pairs]


def broker(slug, name, api, *, intro, build, notes_h2, notes, faqs, extra_kw):
    url = f"/algo-trading/{slug}"
    return url, {
        "title": f"{name} {api} Developer | Algo Trading Bots for {name} | GrowWWW",
        "description": f"Hire a {name} {api} developer. We build algo trading bots for {name} with live orders, stop-losses, daily loss limits, Telegram alerts and SEBI-ready static IP hosting. Bots from {FROM}.",
        "keywords": f"{name} API developer, {name} {api}, {name} algo trading, {name} trading bot, {name} API Python, automated trading {name}, {extra_kw}",
        "h1": f"{name} {api} Developer",
        "intro": intro,
        "service": f"{name} {api} Development",
        "topic": "platform", "serviceBase": BASE, "formService": "Algo trading software", "priority": 0.7,
        "sections": [
            {"h2": "Quick answers", "qa": qa(
                (f"Can you build an algo trading bot for {name}?",
                 f"Yes. We build bots on {name}'s official {api}, so orders go into your own {name} account. Custom bots start from {FROM}, confirmed in a fixed written quote after a free strategy check."),
                (f"Is automated trading through {name}'s API allowed?",
                 f"Yes, through the official API and within SEBI's retail algo rules, including a static IP registered with {name}. We set the bot up to follow {name}'s API process."),
                ("How long does it take?",
                 "A TradingView-alert bot is usually the quickest; a strategy that computes its own signals, with backtesting and risk limits, takes longer. You get a delivery date with the quote."),
            )},
            {"h2": f"What we build on {name}", "bullets": build},
            {"h2": notes_h2, "paras": notes + [SEBI_LINE]},
        ],
        "faqs": faqs,
        "related": ["/algo-trading/tradingview-to-zerodha-dhan-automation", "/algo-trading/options-trading-bot-developer", "/algo-trading/static-ip-for-algo-trading", "/answers/algo-trading-software-price"],
        "published": TODAY, "updated": TODAY,
    }


COMMON_BUILD = [
    "Python trading bots that place market, limit and stop-loss orders",
    "Strategies that read live prices and compute their own signals",
    "TradingView alerts turned into orders through a webhook",
    "Options strategies with strike selection and multi-leg orders",
    "Daily loss limits, maximum trades per day and a kill switch",
    "Telegram alerts for every order, plus a daily P&L report",
]

PAGES = [
    broker("dhan-api-developer", "Dhan", "API",
        intro="We build algo trading bots for Dhan on the official DhanHQ API. Your strategy places and manages orders in your own Dhan account and reports every trade to Telegram.",
        build=COMMON_BUILD + ["Super orders and forever orders where your strategy needs them"],
        notes_h2="Before you automate on Dhan",
        notes=["Dhan's trading API and its market-data API are set up separately, and Dhan's plans and terms change from time to time. We check the current options with you and pick what your strategy actually needs before we start.",
               "Dhan also accepts TradingView webhooks, so traders who already have Pine Script signals can automate quickly. See [TradingView to Dhan automation](/algo-trading/tradingview-to-zerodha-dhan-automation)."],
        faqs=qa(("Can the bot trade F&O on Dhan?", "Yes, as long as the segment is enabled on your Dhan account."),
                ("Do I get the code?", "Yes. The bot runs on a server you control and the code is yours."),
                ("Can I test before using real money?", "Yes. We backtest on past data, then paper trade for a few weeks before going live.")),
        extra_kw="DhanHQ developer, Dhan algo bot, Dhan webhook trading"),
    broker("upstox-api-developer", "Upstox", "API",
        intro="We build algo trading bots for Upstox on its official developer API, with live data, automatic orders, risk limits and Telegram alerts in your own Upstox account.",
        build=COMMON_BUILD + ["Live market data over the Upstox WebSocket feed for intraday strategies"],
        notes_h2="Before you automate on Upstox",
        notes=["You create an app in the Upstox developer console, and the bot signs in each trading day to get a fresh access token. We set up that daily login so the bot is ready before the market opens.",
               "Upstox's API plans and limits change from time to time, so we confirm the current terms for your strategy before we start."],
        faqs=qa(("Can the bot use live Upstox market data?", "Yes. Strategies that compute their own signals can read live ticks from the Upstox feed."),
                ("Do I get the code?", "Yes. You pay for a custom build, so the code is yours."),
                ("Can you move my Zerodha bot to Upstox?", "Yes. We change the broker connection and test it in paper trading before going live.")),
        extra_kw="Upstox algo developer, Upstox API bot, Upstox websocket"),
    broker("angel-one-smartapi-developer", "Angel One", "SmartAPI",
        intro="We build algo trading bots on Angel One's SmartAPI, with automatic orders, live data, stop-losses and Telegram alerts in your own Angel One account.",
        build=COMMON_BUILD + ["Live ticks over the SmartAPI WebSocket for intraday strategies"],
        notes_h2="Before you automate on Angel One",
        notes=["SmartAPI uses a client code, PIN and a time-based one-time password (TOTP) to sign in. We set up a secure daily login so the bot is ready before the market opens.",
               "Angel One's API terms change from time to time, so we confirm the current setup for your account before we start."],
        faqs=qa(("Does the SmartAPI bot need my password every day?", "It signs in with your client code, PIN and TOTP each day. We set this up securely on your own server."),
                ("Can it trade options on Angel One?", "Yes, as long as F&O is enabled on your Angel One account."),
                ("Do I get the code?", "Yes. The code is yours and runs on a server you control.")),
        extra_kw="SmartAPI developer, Angel One algo bot, Angel Broking API"),
    broker("fyers-api-developer", "Fyers", "API",
        intro="We build algo trading bots on the Fyers API, with live data, automatic orders, risk limits and Telegram alerts in your own Fyers account.",
        build=COMMON_BUILD + ["Live data over the Fyers WebSocket for intraday strategies"],
        notes_h2="Before you automate on Fyers",
        notes=["You create an app in the Fyers API dashboard, and the bot signs in each trading day for a fresh token. We set up that daily step so trading starts on time.",
               "Fyers updates its API from time to time; with optional monthly support we keep your bot current."],
        faqs=qa(("Can the bot trade F&O on Fyers?", "Yes, as long as the segment is enabled on your account."),
                ("Do I get the code?", "Yes. The code is yours."),
                ("Can you connect TradingView to Fyers?", "Yes. Your TradingView alert goes to your own server, which places the order through the Fyers API.")),
        extra_kw="Fyers algo developer, Fyers API v3 bot"),
    broker("shoonya-finvasia-api-developer", "Shoonya (Finvasia)", "API",
        intro="We build algo trading bots on the Shoonya API from Finvasia, with automatic orders, live data, stop-losses and Telegram alerts in your own Shoonya account.",
        build=COMMON_BUILD,
        notes_h2="Before you automate on Shoonya",
        notes=["The Shoonya API signs in with your user ID, password and a one-time code. We set up a secure daily login on your own server so the bot is ready before the market opens.",
               "Finvasia's API terms change from time to time, so we confirm the current setup for your account before we start."],
        faqs=qa(("Can the bot trade options on Shoonya?", "Yes, as long as F&O is enabled on your account."),
                ("Do I get the code?", "Yes. The code is yours."),
                ("Can you move my bot from another broker to Shoonya?", "Yes. We change the broker connection and paper trade before going live.")),
        extra_kw="Finvasia API developer, Shoonya algo bot, Noren API"),
    broker("icici-breeze-api-developer", "ICICI Direct", "Breeze API",
        intro="We build algo trading bots on ICICI Direct's Breeze API, with automatic orders, live data, risk limits and Telegram alerts in your own ICICI Direct account.",
        build=COMMON_BUILD + ["Historical data from Breeze for backtesting"],
        notes_h2="Before you automate on ICICI Direct",
        notes=["Breeze needs an app key and a session created each trading day. We set up that daily login so the bot is ready before the market opens.",
               "ICICI Direct's API terms change from time to time, so we confirm the current setup for your account before we start."],
        faqs=qa(("Can I backtest with Breeze data?", "Yes. Breeze provides historical data that we can use to test your rules before going live."),
                ("Do I get the code?", "Yes. The code is yours."),
                ("Can it trade F&O on ICICI Direct?", "Yes, as long as the segment is enabled on your account.")),
        extra_kw="Breeze Connect developer, ICICI Direct algo trading, Breeze API Python"),
    broker("kotak-neo-api-developer", "Kotak Neo", "Trade API",
        intro="We build algo trading bots on the Kotak Neo Trade API, with automatic orders, live data, stop-losses and Telegram alerts in your own Kotak Securities account.",
        build=COMMON_BUILD,
        notes_h2="Before you automate on Kotak Neo",
        notes=["The Kotak Neo API signs in with your credentials and a one-time password. We set up a secure daily login on your own server so the bot is ready before the market opens.",
               "Kotak's API terms change from time to time, so we confirm the current setup for your account before we start."],
        faqs=qa(("Can the bot trade options on Kotak Neo?", "Yes, as long as F&O is enabled on your account."),
                ("Do I get the code?", "Yes. The code is yours."),
                ("Can you connect TradingView to Kotak Neo?", "Yes. Your alert goes to your own server, which places the order through the Kotak Neo API.")),
        extra_kw="Kotak Neo algo developer, Kotak Securities API bot"),
]

# Delta Exchange (crypto) is not a SEBI-regulated broker, so it gets its own text.
PAGES.append(("/algo-trading/delta-exchange-trading-bot-developer", {
    "title": "Delta Exchange Trading Bot Developer | Crypto Algo Trading | GrowWWW",
    "description": f"Hire a Delta Exchange API developer. Crypto futures and options trading bots with stop-losses, position limits and Telegram alerts, on your own account. Bots from {FROM}.",
    "keywords": "Delta Exchange API developer, Delta Exchange trading bot, crypto trading bot India, crypto options bot, BTC futures bot, Delta Exchange algo trading",
    "h1": "Delta Exchange Trading Bot Developer",
    "intro": "We build crypto trading bots on the Delta Exchange API for futures and options, running 24x7 on your own account with stop-losses, position limits and Telegram alerts.",
    "service": "Delta Exchange Trading Bot Development",
    "topic": "platform", "serviceBase": BASE, "formService": "Algo trading software", "priority": 0.6,
    "sections": [
        {"h2": "Quick answers", "qa": qa(
            ("Can you build a trading bot for Delta Exchange?", f"Yes. We build on the official Delta Exchange API for futures and options, on your own account. Custom bots start from {FROM}, confirmed in a fixed quote."),
            ("Does the bot run 24x7?", "Yes. Crypto markets never close, so the bot runs on a cloud server with automatic restarts and alerts if anything stops."),
            ("What about tax on crypto profits in India?", "Crypto gains are taxed at a flat 30% with 1% TDS on transfers; speak to your accountant. The bot's trade log makes record-keeping easier."),
        )},
        {"h2": "What we build on Delta Exchange", "bullets": [
            "Futures and perpetual bots for BTC, ETH and other contracts",
            "Options strategies with strike selection and hedges",
            "Grid, breakout and indicator-based strategies",
            "Leverage caps, position limits, daily loss limits and a kill switch",
            "Telegram alerts for every order and a daily P&L report"]},
        {"h2": "Crypto risk, plainly", "paras": [
            "Crypto is volatile and leverage magnifies losses as well as gains. We build the bot with hard limits you set, and we backtest and paper trade before going live. We build software; we don't give investment advice or promise returns."]},
    ],
    "faqs": qa(("Do I get the code?", "Yes. The code is yours and runs on a server you control."),
               ("Can you move my Binance strategy to Delta Exchange?", "Yes. We change the exchange connection and test it before going live.")),
    "related": ["/algo-trading/crypto-trading-bot-developer", "/algo-trading/vps-cloud-server-for-algo-trading", "/answers/algo-trading-software-price"],
    "published": TODAY, "updated": TODAY,
}))


def sebi(slug, *, title, description, keywords, h1, intro, sections, faqs, related):
    return f"/algo-trading/{slug}", {
        "title": title, "description": description, "keywords": keywords, "h1": h1, "intro": intro,
        "service": h1, "topic": "platform", "serviceBase": BASE, "formService": "Algo trading software", "priority": 0.7,
        "sections": sections, "faqs": faqs, "related": related, "published": TODAY, "updated": TODAY,
    }


PAGES += [
    sebi("static-ip-for-algo-trading",
        title="Static IP for Algo Trading in India (SEBI 2026): Setup Service | GrowWWW",
        description="Need a static IP for algo trading under SEBI's 2026 rules? We set up a cloud server with a fixed IP, register it with your broker and move your bot onto it.",
        keywords="static IP for algo trading, static IP algo trading India, SEBI static IP rule, broker static IP whitelist, Zerodha static IP, algo trading static IP setup",
        h1="Static IP for Algo Trading: Setup Service",
        intro="Since 1 April 2026, orders placed through a broker API must come from a static IP registered with your broker. We set up the server, the IP and the registration, and move your bot onto it.",
        sections=[
            {"h2": "Quick answers", "qa": qa(
                ("Do I need a static IP for algo trading in India?", "Yes, if your orders go through a broker API. Under SEBI's retail algo framework, in force for all brokers since 1 April 2026, each API key is linked to a static IP registered with your broker, and orders from other addresses are rejected."),
                ("Can I use my home internet?", "Usually not: most home and mobile connections change their IP. Some internet providers sell a static IP, but a small cloud server with a fixed IP is simpler and keeps the bot running when your computer is off."),
                ("What does the setup include?", "A cloud server with a fixed IP, the bot installed and scheduled, the IP registered in your broker's developer console with you, and Telegram alerts if anything stops."),
                ("How much does it cost?", "The server is a small monthly fee to the hosting company. Our setup is quoted with your bot, or as a small fixed job if you already have one."),
            )},
            {"h2": "How we set it up", "steps": [
                {"title": "Pick the location", "text": "A server close to the exchange, in Mumbai, for low delay."},
                {"title": "Create the server", "text": "A cloud server with a fixed public IP, in your own account."},
                {"title": "Register the IP", "text": "You add the IP in your broker's API settings, with us on a call."},
                {"title": "Move the bot", "text": "We install your bot and schedule the daily broker login."},
                {"title": "Test and go live", "text": "We test an order in paper or small size and turn on Telegram alerts."}]},
        ],
        faqs=qa(("Can I use one static IP for two brokers?", "Yes. The same server IP can be registered with each broker you use."),
                ("What if my IP changes?", "A cloud server's fixed IP doesn't change. If you ever move servers, you update the IP with your broker."),
                ("Do you set it up for Zerodha, Dhan, Upstox and Angel One?", "Yes, and for other brokers with an official API.")),
        related=["/algo-trading/vps-cloud-server-for-algo-trading", "/algo-trading/make-trading-bot-sebi-compliant", "/guides/is-algo-trading-legal-in-india", "/algo-trading/zerodha-kite-api-developer"]),
    sebi("vps-cloud-server-for-algo-trading",
        title="VPS / Cloud Server for Algo Trading in India: Setup and Hosting | GrowWWW",
        description="Run your trading bot on a cloud server (VPS) close to the exchange, with a static IP, automatic restarts, daily login and Telegram alerts. Set up by GrowWWW.",
        keywords="VPS for algo trading India, cloud server for trading bot, algo trading VPS Mumbai, trading bot hosting, AWS for algo trading, VPS static IP trading",
        h1="Cloud Server (VPS) for Algo Trading",
        intro="Your bot should run on a server, not your laptop. We set up a cloud server close to the exchange, with a fixed IP, automatic restarts and alerts, so it trades every day without you watching.",
        sections=[
            {"h2": "Quick answers", "qa": qa(
                ("Why run an algo on a VPS instead of my computer?", "A server stays on, has a stable internet connection and a fixed IP that SEBI's rules require for API orders. Your laptop can sleep, update or lose Wi-Fi in the middle of a trade."),
                ("Which location is best?", "A data centre in Mumbai, close to NSE and BSE, keeps delay low for Indian markets."),
                ("What does a VPS cost?", "A small server for one or two bots costs a modest monthly fee to the hosting company; you pay them directly, so the server stays in your control."),
            )},
            {"h2": "What we set up", "bullets": [
                "A cloud server in Mumbai with a fixed public IP",
                "Your bot installed, with the daily broker login scheduled before market open",
                "Automatic restart if the bot or server stops",
                "Daily logs and a Telegram alert if anything fails",
                "Secure access: keys stored safely and only you and we can sign in"]},
        ],
        faqs=qa(("Can several bots run on one server?", "Yes, as long as the server is sized for them."),
                ("Who pays the hosting company?", "You do, directly, so the server and its data stay yours."),
                ("Can you manage the server for me?", "Yes, on an optional monthly support plan.")),
        related=["/algo-trading/static-ip-for-algo-trading", "/algo-trading/make-trading-bot-sebi-compliant", "/answers/algo-trading-software-price"]),
    sebi("algo-id-exchange-registration-help",
        title="Algo ID and Exchange Registration for Algo Trading (SEBI 2026) | GrowWWW",
        description="Does your trading bot need exchange registration or an Algo ID under SEBI's 2026 rules? What applies to your own strategy, and how we prepare your bot for your broker's process.",
        keywords="algo ID SEBI, algo registration exchange, SEBI algo framework 2026, register algo with broker, white box black box algo, algo trading approval India",
        h1="Algo ID and Exchange Registration Help",
        intro="SEBI's retail algo framework tags algo orders and asks brokers to register certain strategies with the exchange. Here's what applies to your own bot, and how we prepare it for your broker's process.",
        sections=[
            {"h2": "Quick answers", "qa": qa(
                ("Does my own trading bot need exchange registration?", "Under SEBI's framework, strategies that place fewer than 10 orders a second don't need separate exchange registration; they still go through your broker's API with a registered static IP. Faster strategies are registered with the exchange through your broker."),
                ("What is an Algo ID?", "Exchanges identify algo orders with a unique identifier so they can be traced. Your broker handles the tagging for orders placed through its API; we make sure your bot follows the broker's process."),
                ("What are white-box and black-box algos?", "A white-box algo's logic is disclosed; a black-box algo's logic is hidden. Providers who offer algos to other traders must be empanelled with the exchange, and black-box providers face extra SEBI requirements, including research analyst registration."),
            )},
            {"h2": "How we help", "bullets": [
                "Check whether your strategy's order rate needs registration",
                "Build or adjust the bot to follow your broker's algo process",
                "Set up the static IP and server the rules require",
                "Prepare the documents your broker asks for, if registration is needed"]},
            {"h2": "Please note", "paras": ["This page is general information, not legal advice. Rules and broker processes change; we confirm the current requirements with your broker for your case."]},
        ],
        faqs=qa(("Can I sell my algo to other traders?", "Only with the right approvals: providers offering algos to other traders must be empanelled with the exchange, and black-box providers need further SEBI registration."),),
        related=["/guides/is-algo-trading-legal-in-india", "/algo-trading/make-trading-bot-sebi-compliant", "/algo-trading/static-ip-for-algo-trading"]),
    sebi("make-trading-bot-sebi-compliant",
        title="Make Your Trading Bot SEBI-Compliant (2026 Rules) | GrowWWW",
        description="Already running a trading bot? We move it onto your broker's official API with a registered static IP, add risk limits and logs, and follow your broker's algo process under SEBI's 2026 rules.",
        keywords="SEBI compliant trading bot, make algo SEBI compliant, SEBI algo rules 2026, update trading bot static IP, algo trading compliance India",
        h1="Make Your Trading Bot SEBI-Compliant",
        intro="If your bot was built before the 2026 rules, it may stop working or break your broker's terms. We review it, move it onto the official API with a registered static IP and add the risk controls the rules expect.",
        sections=[
            {"h2": "Quick answers", "qa": qa(
                ("My bot worked last year. Why update it now?", "Since 1 April 2026, brokers accept API orders only from a static IP registered to your API key, and they follow SEBI's algo process. Bots running from home internet or unofficial connections can be blocked."),
                ("What do you change?", "We move the bot onto your broker's official API, host it on a server with a registered static IP, add order-rate limits, daily loss limits and logs, and follow your broker's algo process."),
                ("Do I need to rewrite the strategy?", "Usually not. The trading rules stay the same; we change how and where the bot connects and add safety checks."),
                ("How much does it cost?", f"It depends on the current code and broker. A review is free in our strategy check; full rebuilds start from {FROM}."),
            )},
            {"h2": "What we check", "bullets": [
                "Is the bot using the broker's official API?",
                "Do orders come from a static IP registered with the broker?",
                "Is the order rate within the limit for unregistered strategies?",
                "Are there daily loss limits, maximum orders and a kill switch?",
                "Is every order logged so you can review it later?"]},
        ],
        faqs=qa(("Can you update a bot someone else wrote?", "Yes, if you have the code. We review it first and tell you whether to update it or rebuild it."),
                ("Do you handle unofficial browser-automation bots?", "We move them onto the broker's official API instead, which is the supported route.")),
        related=["/algo-trading/static-ip-for-algo-trading", "/algo-trading/algo-id-exchange-registration-help", "/guides/is-algo-trading-legal-in-india"]),
]

# Quick answers + sharper titles for algo pages sitting on page 2.
LIFT = {
    "/algo-trading/zerodha-kite-api-developer": {
        "title": "Zerodha Kite API Algo Developer (SEBI 2026 Ready) | Trading Bots | GrowWWW",
        "qa": qa(("Can you build a trading bot for Zerodha?", f"Yes. We build bots on Zerodha's official Kite Connect API, running on your own account with stop-losses, daily loss limits and Telegram alerts. Custom bots start from {FROM}."),
                 ("Does a Zerodha bot need a static IP now?", "Yes. Since 1 April 2026, Kite Connect orders must come from a static IP registered in your Kite developer console. We host the bot on a server with a fixed IP and register it with you."),
                 ("Do I need the paid Kite Connect plan?", "Only if the bot needs Zerodha's live or historical data (₹500 per app per month at the time of writing). For TradingView or Amibroker signals, the free personal API can be enough.")),
    },
    "/algo-trading/pine-script-developer": {
        "title": "Pine Script Developer India | TradingView Indicators, Strategies & Auto-Trading | GrowWWW",
        "qa": qa(("Can you write a TradingView indicator or strategy for me?", "Yes. Send the rules or a screenshot of what you want; we code it in Pine Script with alerts and backtest settings, and you own the script."),
                 ("Can a Pine Script strategy place trades automatically?", "Yes. TradingView alerts can go to your own server, which places orders through your broker's API, such as Zerodha, Dhan or Upstox."),
                 ("How much does Pine Script work cost?", f"Small indicator jobs are quoted individually; full automated strategies with broker connection start from {FROM}.")),
    },
    "/algo-trading/mt5-expert-advisor-developer": {
        "title": "MT5 Expert Advisor Developer | Custom MQL5 EA Programming | GrowWWW",
        "qa": qa(("Can you code an MT5 Expert Advisor from my rules?", "Yes. We write it in MQL5 with your entries, exits, money management and filters, and test it in the MT5 Strategy Tester."),
                 ("Can you convert my MT4 EA or TradingView strategy to MT5?", "Yes. We convert MQL4 or Pine Script logic to MQL5 and compare results so the behaviour matches."),
                 ("How much does an MT5 EA cost?", f"It depends on the rules and filters. Custom EAs start from {FROM}, confirmed in a fixed quote.")),
    },
    "/algo-trading/tradingview-to-zerodha-dhan-automation": {
        "title": "TradingView to Zerodha & Dhan Auto-Trading (Webhook Bot, SEBI-Ready) | GrowWWW",
        "qa": qa(("Can TradingView alerts place orders in Zerodha or Dhan automatically?", "Yes. The alert's webhook goes to your own server, which places the order through the broker's official API."),
                 ("Is it allowed under SEBI's 2026 rules?", "Yes, when orders go through the official API from a static IP registered with your broker. We set that up for you."),
                 ("How much does TradingView automation cost?", f"Custom TradingView-to-broker bots start from {FROM}, depending on alerts, instruments and order types.")),
    },
}

d = json.load(open(P))
for url, cfg in PAGES:
    d["pages"][url] = cfg

for url, ch in LIFT.items():
    p = d["pages"][url]
    p["title"] = ch["title"]
    p["sections"] = [s for s in p["sections"] if s.get("h2") != "Quick answers"]
    p["sections"].insert(0, {"h2": "Quick answers", "qa": ch["qa"]})
    p["updated"] = TODAY

# ₹60,000 starting price on the cost pages.
g = d["pages"]["/guides/algo-trading-software-cost-india"]
g["title"] = f"Algo Trading Software Cost in India (2026): Bots from {FROM} | GrowWWW"
for s in g["sections"]:
    for x in s.get("qa", []):
        if x["q"] == "What is the price of algo trading software in India?":
            x["a"] = (f"Custom algo trading bots from GrowWWW start from {FROM}. The final price depends on the strategy: a bot that sends one TradingView alert to your broker sits near the start; a multi-leg options system with backtesting and a dashboard costs more. You get a fixed written quote after a free strategy check, with running costs listed separately. [Ask for a quote](/services/algo-trading).")
g["faqs"] = [f for f in g["faqs"] if not f["q"].startswith("Why can't you give a price")]
g["faqs"].append({"q": "What is the starting price for a custom algo bot?", "a": f"Custom bots start from {FROM}. You get a fixed written quote after a free strategy check, so you know the full price before work starts."})
g["updated"] = TODAY

a = d["pages"]["/answers/algo-trading-software-price"]
for s in a["sections"]:
    for x in s.get("qa", []):
        if x["q"] == "What is the price of algo trading software in India?":
            x["a"] = (f"Custom algo trading software from GrowWWW starts from {FROM}. The final price depends on the strategy: a bot that sends one TradingView alert to your broker sits near the start; a multi-leg options system with backtesting and a dashboard costs more. You get a fixed written quote after a free strategy check, with running costs listed separately.")
a["title"] = f"Algo Trading Software Price in India: From {FROM} – 10 Questions Answered | GrowWWW"
a["updated"] = TODAY

# Link new pages from the algo service page and the platform pages.
svc = d["pages"][BASE]
rel = svc.setdefault("related", [])
for u in ["/algo-trading/dhan-api-developer", "/algo-trading/upstox-api-developer", "/algo-trading/angel-one-smartapi-developer", "/algo-trading/static-ip-for-algo-trading", "/algo-trading/make-trading-bot-sebi-compliant"]:
    if u not in rel:
        rel.append(u)

json.dump(d, open(P, "w"), ensure_ascii=False, indent=2)
open(P, "a").write("\n")
print(len(PAGES), "new pages; lifted", len(LIFT))
