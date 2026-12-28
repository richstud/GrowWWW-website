# Free trading tools section (/tools). Run: python3 scripts/tools-pages.py (safe to re-run).
import json

P = "src/seo/seo.config.json"
TODAY = "2026-12-29"
d = json.load(open(P))
pages = d["pages"]


def qa(*pairs):
    return [{"q": q, "a": a} for q, a in pairs]


NO_ADVICE = ("Is this investment advice?", "No. These are calculators and reference data. They don't tell you what to trade; check figures with your broker before placing orders.")

pages["/tools"] = {
    "topic": "tool", "priority": 0.8,
    "title": "Free Trading Tools for Indian F&O Traders | Lot Sizes, Expiry, Calculators | GrowWWW",
    "description": "Free tools for Indian traders: F&O lot sizes and 2027 expiry calendar, position size calculator and option payoff calculator for Nifty, Bank Nifty and Sensex.",
    "keywords": "free trading tools India, F&O tools, option payoff calculator, position size calculator, Nifty lot size, expiry calendar 2027, trading calculator India",
    "h1": "Free Trading Tools",
    "label": "Free tools",
    "intro": "Simple, free tools for Indian F&O traders: current lot sizes, a holiday-adjusted expiry calendar, a position size calculator and an option payoff calculator. No sign-up, nothing to install.",
    "service": "Free trading tools",
    "formService": "Algo trading software",
    "sections": [
        {"h2": "Tools", "links": [
            {"to": "/tools/fo-lot-size-expiry-calendar", "label": "F&O lot size and expiry calendar 2027", "text": "Nifty, Bank Nifty, Fin Nifty, Midcap Nifty and Sensex lot sizes, every expiry date and market holidays."},
            {"to": "/tools/position-size-calculator", "label": "Position size calculator", "text": "How many lots or shares to trade so a stop-loss costs only the risk you choose."},
            {"to": "/tools/option-payoff-calculator", "label": "Option payoff calculator", "text": "Profit and loss at expiry for straddles, strangles, iron condors and spreads."}]},
        {"h2": "Want these rules running on their own?", "paras": [
            "Every calculation here can run inside a trading bot: lot sizes and expiries read from your broker each morning, position size worked out before each order, and a payoff check before a multi-leg trade goes in. That's what we build. Custom bots start from ₹60,000."]},
    ],
    "faqs": qa(("Are these tools free?", "Yes. They're free to use, with no sign-up."), NO_ADVICE),
    "related": ["/services/algo-trading", "/algo-trading/option-selling-algo-bot", "/algo-trading/static-ip-for-algo-trading"],
    "published": TODAY, "updated": TODAY,
}

pages["/tools/fo-lot-size-expiry-calendar"] = {
    "topic": "tool", "serviceBase": "/tools", "widget": "fno-calendar", "priority": 0.8,
    "title": "F&O Lot Size & Expiry Calendar 2027: Nifty 65, Bank Nifty 30, Sensex | GrowWWW",
    "description": "Current F&O lot sizes for Nifty (65), Bank Nifty (30), Fin Nifty, Midcap Nifty and Sensex, plus every 2027 expiry date adjusted for NSE and BSE holidays.",
    "keywords": "Nifty lot size, Bank Nifty lot size, Sensex lot size 2027, F&O lot size 2027, Nifty expiry dates 2027, Bank Nifty expiry date, expiry calendar 2027, NSE holidays 2027, Nifty weekly expiry Tuesday",
    "h1": "F&O Lot Size and Expiry Calendar 2027",
    "intro": "Lot sizes for India's index options and every expiry date for 2027, moved to the previous trading day when an expiry falls on a market holiday. Pick an index to see its full calendar.",
    "sections": [
        {"h2": "Quick answers", "qa": qa(
            ("What is the Nifty lot size?", "65 units, for contracts from January 2026 onwards (NSE circular NSE/FAOP/70616)."),
            ("What is the Bank Nifty lot size?", "30 units. Bank Nifty now has monthly expiries only, on the last Tuesday of the month."),
            ("What is the Sensex lot size?", "20 units, rising to 25 for contracts expiring from January 2027."),
            ("What day is the Nifty expiry?", "Nifty weekly options expire every Tuesday and the monthly contract on the last Tuesday of the month. BSE Sensex options expire on Thursdays."),
            ("What happens when expiry falls on a holiday?", "It moves to the previous trading day. For example, the January 2027 NSE monthly expiry moves from Tuesday 26 January (Republic Day) to Monday 25 January."),
        )},
        {"h2": "Market holidays in 2027", "paras": [
            "NSE and BSE are shut on 10 weekdays in 2027: 26 January (Republic Day), 10 March (Id-Ul-Fitr), 22 March (Holi), 26 March (Good Friday), 14 April (Dr. Baba Saheb Ambedkar Jayanti), 15 April (Shri Ram Navami), 19 April (Shri Mahavir Jayanti), 17 May (Bakri Id), 16 June (Muharram) and 29 October (Diwali Laxmi Pujan, with a Muhurat trading session). Source: NSE circulars NSE/CMTR/78111 and NSE/FAOP/78112."]},
        {"h2": "For algo traders", "paras": [
            "Lot sizes change twice a year and expiry days can move. A trading bot should read both from the broker's instrument list every morning instead of hard-coding them, or it will one day send the wrong quantity. See our [Nifty and Bank Nifty options bots](/algo-trading/nifty-banknifty-options-algo-bot)."]},
    ],
    "faqs": qa(
        ("How often do lot sizes change?", "The exchanges review index lot sizes twice a year under SEBI rules. We update this page when they do."),
        ("Are stock F&O lot sizes here?", "Not yet: this page covers index options. Check stock lot sizes on NSE's website or your broker's contract list."),
        NO_ADVICE,
    ),
    "related": ["/tools/option-payoff-calculator", "/tools/position-size-calculator", "/algo-trading/nifty-banknifty-options-algo-bot"],
    "published": TODAY, "updated": TODAY,
}

pages["/tools/position-size-calculator"] = {
    "topic": "tool", "serviceBase": "/tools", "widget": "position-size", "priority": 0.8,
    "title": "Position Size Calculator for Nifty, Bank Nifty & Stocks (Lots and Shares) | GrowWWW",
    "description": "Free position size calculator for Indian traders: enter capital, risk %, entry and stop-loss to get the number of F&O lots or shares to trade, with reward-to-risk.",
    "keywords": "position size calculator, position size calculator India, lot size calculator, risk per trade calculator, Nifty position size, how many lots to trade, stop loss calculator",
    "h1": "Position Size Calculator",
    "intro": "Work out how many lots or shares to trade so that, if your stop-loss is hit, you lose only the amount you decided on. Works for Nifty, Bank Nifty and Sensex options and futures, stock F&O and shares.",
    "sections": [
        {"h2": "How it works", "steps": [
            {"title": "Risk budget", "text": "Capital × risk per trade. With ₹5,00,000 and 1%, you can lose ₹5,000 on this trade."},
            {"title": "Risk per lot", "text": "The gap between entry and stop-loss × lot size. A ₹30 stop on a Nifty option with a lot of 65 risks ₹1,950 per lot."},
            {"title": "Lots", "text": "Risk budget ÷ risk per lot, rounded down. ₹5,000 ÷ ₹1,950 = 2 lots."}]},
        {"h2": "Quick answers", "qa": qa(
            ("How much should I risk per trade?", "Many traders keep it between 0.5% and 2% of capital, so a run of losses doesn't wipe out the account. The right figure depends on you."),
            ("Does this work for option selling?", "It sizes the trade from your stop-loss, but option sellers also need to check margin with their broker."),
        )},
    ],
    "faqs": qa(
        ("Does it include brokerage and slippage?", "No. Real losses can be larger if the price gaps past your stop-loss or fills are poor."),
        NO_ADVICE,
    ),
    "related": ["/tools/option-payoff-calculator", "/tools/fo-lot-size-expiry-calendar", "/algo-trading/supertrend-ema-strategy-bot"],
    "published": TODAY, "updated": TODAY,
}

pages["/tools/option-payoff-calculator"] = {
    "topic": "tool", "serviceBase": "/tools", "widget": "option-payoff", "priority": 0.8,
    "title": "Option Payoff Calculator: Straddle, Strangle, Iron Condor (Nifty, Bank Nifty) | GrowWWW",
    "description": "Free option payoff calculator for Nifty, Bank Nifty and Sensex: build straddles, strangles, iron condors or spreads and see max profit, max loss and breakevens at expiry.",
    "keywords": "option payoff calculator, option strategy calculator, straddle calculator, iron condor calculator, Nifty option payoff, Bank Nifty option calculator, breakeven calculator options, options profit calculator India",
    "h1": "Option Payoff Calculator",
    "intro": "See the profit or loss at expiry for any combination of calls and puts on Nifty, Bank Nifty, Fin Nifty, Midcap Nifty or Sensex. Start from a ready-made strategy, then change strikes, premiums and lots.",
    "sections": [
        {"h2": "Quick answers", "qa": qa(
            ("What does the payoff chart show?", "Your total profit or loss at expiry, in rupees, for each possible closing price of the index. Green is profit, red is loss."),
            ("What is a breakeven?", "The closing price at which the strategy makes neither profit nor loss. A short straddle has two: the strike plus and minus the total premium received."),
            ("Why does it say unlimited?", "A short call or short put without a protecting leg can lose without a set limit if the index moves far enough. An iron condor adds bought wings to cap that loss."),
        )},
        {"h2": "Strategies you can build", "bullets": [
            "Short straddle and short strangle", "Iron condor", "Bull call spread", "Long call and long put", "Any custom mix: add or remove legs freely"]},
    ],
    "faqs": qa(
        ("Does it show profit before expiry?", "No. It shows the payoff at expiry. Before expiry, option prices also depend on time left and volatility."),
        NO_ADVICE,
    ),
    "related": ["/algo-trading/option-selling-algo-bot", "/tools/fo-lot-size-expiry-calendar", "/tools/position-size-calculator"],
    "published": TODAY, "updated": TODAY,
}

# Link the tools from the algo service page and option pages.
for page, add in {
    "/services/algo-trading": ["/tools"],
    "/algo-trading/option-selling-algo-bot": ["/tools/option-payoff-calculator"],
    "/algo-trading/nifty-banknifty-options-algo-bot": ["/tools/fo-lot-size-expiry-calendar"],
}.items():
    r = pages[page].setdefault("related", [])
    for u in add:
        if u not in r:
            r.append(u)

json.dump(d, open(P, "w"), ensure_ascii=False, indent=2)
print("tools pages ok")
