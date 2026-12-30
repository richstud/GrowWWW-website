# Navi Mumbai local pages + better titles on low-click pages (30 Dec 2026). Safe to re-run.
import json

P = "src/seo/seo.config.json"
TODAY = "2026-12-30"
d = json.load(open(P))
pages = d["pages"]
WA = "+91 84540 75281"
OFFICE = "D-3088, Bema Office Complex, Kalamboli, Panvel 410218"
PROOF = "Running since 2015, rated 4.4 on Google and 4.6 on Justdial"


def qa(*pairs):
    return [{"q": q, "a": a} for q, a in pairs]


def upd(path, **kw):
    pages[path].update(kw)
    pages[path]["updated"] = TODAY


def faqs_front(path, new):
    """Put new FAQs first, keep old ones whose question isn't replaced."""
    old = pages[path].get("faqs", [])
    qs = {f["q"] for f in new}
    pages[path]["faqs"] = new + [f for f in old if f["q"] not in qs]


VISIT = (f"Is there an office I can visit in Navi Mumbai?", f"Yes. Our team works from {OFFICE}, Monday to Friday, 8 AM to 8 PM. WhatsApp {WA} to fix a time, or we can come to you.")

# ---------- Navi Mumbai city pages ----------
upd("/web-design-company-navi-mumbai",
    title="Website Development Company in Navi Mumbai | Web Design, Vashi to Panvel | GrowWWW",
    description=f"Website design and development company in Navi Mumbai with an office in Kalamboli. Fast, mobile-first websites and online stores that bring calls and WhatsApp enquiries. {PROOF}.",
    keywords="website development company in Navi Mumbai, web design company in Navi Mumbai, website designer Navi Mumbai, web development company Navi Mumbai, website development agency Navi Mumbai, website design Vashi, website designer Kharghar, website design Panvel, ecommerce website Navi Mumbai, website redesign Navi Mumbai",
    h1="Website development company in Navi Mumbai",
    intro=f"We design and build websites for Navi Mumbai businesses from our office in Kalamboli: fast, mobile-first sites and online stores that show up on Google and turn visitors into calls and WhatsApp enquiries. {PROOF}.",
    service="Website Design & Development",
    serviceBase="/services/web-design",
    formService="Website design & development",
    included=[
        "Mobile-first business websites and landing pages",
        "Online stores with UPI and card payments",
        "Website redesign that keeps your Google ranking",
        "SEO set-up: titles, speed, schema and Google Search Console",
        "Google Business Profile set-up and linking",
        "WhatsApp, call and enquiry buttons on every page",
        "Hosting, security and updates after launch",
    ])
faqs_front("/web-design-company-navi-mumbai", qa(
    ("How much does a website cost in Navi Mumbai?", "It depends on the number of pages and features, such as an online store, bookings or a CMS. After a free call or audit you get a fixed written quote, with no surprises later."),
    ("How long does it take to build a website?", "A small business website is usually live within a few weeks. Larger sites and online stores take longer; the timeline is written into your quote."),
    ("Will my website rank on Google?", "We build every site with SEO basics in place: fast pages, proper titles, schema and Search Console. For competitive searches, we recommend ongoing SEO as well."),
    VISIT,
    ("Which areas do you cover?", "All of Navi Mumbai and nearby: Vashi, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, Panvel, Ulwe, Airoli and Ghansoli, plus Mumbai and Thane."),
))

upd("/digital-marketing-agency-navi-mumbai",
    title="Digital Marketing Agency in Navi Mumbai | SEO Company, Vashi to Panvel | GrowWWW",
    description=f"Digital marketing agency and SEO company in Navi Mumbai: Google Maps ranking, local SEO, Google Ads and Instagram for businesses in Vashi, Kharghar, Belapur, Ulwe and Panvel. Office in Kalamboli.",
    h1="Digital marketing agency and SEO company in Navi Mumbai",
    intro=f"Most Navi Mumbai customers search \"near me\", in Vashi, Kharghar, Nerul or Panvel. From our office in Kalamboli we make sure they find you: Google Business Profile, local SEO pages, reviews, and ads targeted to the nodes you actually serve. {PROOF}.")
faqs_front("/digital-marketing-agency-navi-mumbai", qa(
    ("How long does SEO take in Navi Mumbai?", "Google Maps and Business Profile improvements often show within weeks. Ranking a website for competitive searches like \"SEO company in Navi Mumbai\" usually takes three to six months of steady work."),
    ("How much do SEO services cost?", "It depends on how many services and areas you want to rank for. After a free audit you get a fixed monthly quote and a clear list of what's included."),
    ("Do you guarantee first position on Google?", "No honest agency can guarantee a position: Google decides. We show you monthly reports of rankings, calls and enquiries so you can see what's working."),
    VISIT,
))

upd("/software-development-company-navi-mumbai",
    title="Software Development Company in Navi Mumbai | Custom Software & Apps | GrowWWW",
    description=f"Custom software development company in Navi Mumbai: CRMs, billing, logistics and inventory software, web apps and mobile apps for businesses in Vashi, Belapur, Airoli, Taloja and Panvel. Office in Kalamboli.")
faqs_front("/software-development-company-navi-mumbai", qa(VISIT))

upd("/app-development-company-navi-mumbai",
    title="Mobile App Development Company in Navi Mumbai | Android & iOS Apps | GrowWWW",
    description="Mobile app development company in Navi Mumbai: Android and iOS apps with your logo, admin panel, payments and Play Store publishing. Office in Kalamboli. Fixed quote, free consultation.",
    h1="Mobile app development company in Navi Mumbai")
faqs_front("/app-development-company-navi-mumbai", qa(VISIT))

upd("/ai-automation-company-navi-mumbai",
    title="AI & WhatsApp Automation Company in Navi Mumbai | Chatbots, CRM | GrowWWW",
    description="AI and business automation in Navi Mumbai: WhatsApp chatbots, lead follow-up, CRM and workflow automation for clinics, real estate, logistics and shops. Office in Kalamboli. Free consultation.")
faqs_front("/ai-automation-company-navi-mumbai", qa(VISIT))

# ---------- Node pages ----------
NODES = {
    "/website-design-seo-company-vashi": dict(
        name="Vashi", short="SEO Company in Vashi",
        landmarks="Sector 17, Palm Beach Road, the APMC markets and around Vashi station",
        dist="about 20 minutes from our Kalamboli office",
        extra=("Do you work with APMC traders and wholesalers?", "Yes: websites, Google Business Profiles, WhatsApp catalogues and simple billing or order apps for traders in the APMC markets.")),
    "/website-design-seo-company-ulwe": dict(
        name="Ulwe", short="SEO Company in Ulwe",
        landmarks="Ulwe's sectors near the Navi Mumbai International Airport, Bamandongri and the new residential towers",
        dist="about 15 minutes from our Kalamboli office",
        extra=("Is Ulwe a good place for local SEO?", "Yes. Ulwe is growing fast around the new airport, and few local businesses have strong Google listings yet, so early movers can rank quickly.")),
    "/website-design-seo-company-cbd-belapur": dict(
        name="CBD Belapur", short="SEO Company in CBD Belapur",
        landmarks="the CBD Belapur station area, CIDCO Bhavan, Konkan Bhavan and the office towers of Sector 11 and 15",
        dist="about 15 minutes from our Kalamboli office",
        extra=("Do you work with offices and consultants in Belapur?", "Yes: company websites, LinkedIn-ready landing pages, Google Business Profiles and lead-generation campaigns for consultants, CAs, lawyers and B2B firms.")),
    "/website-design-seo-company-kharghar": dict(
        name="Kharghar", short="SEO Company in Kharghar",
        landmarks="Utsav Chowk, Central Park, Little World Mall and the coaching and clinic clusters of Sectors 7 to 35",
        dist="about 10 minutes from our Kalamboli office",
        extra=("Do you help coaching classes and clinics in Kharghar?", "Yes: admission and appointment landing pages, Google Maps ranking, review collection and targeted Google and Instagram ads.")),
    "/website-design-seo-company-kalamboli-panvel": dict(
        name="Kalamboli and Panvel", short="SEO Company in Kalamboli & Panvel",
        landmarks="the Kalamboli Steel Market, Kalamboli Circle, Kamothe, Khanda Colony and around Panvel station",
        dist="right where our office is, in Bema Office Complex, Kalamboli",
        extra=("Do you work with steel and logistics businesses?", "Yes: websites, product catalogues, inquiry forms and simple stock or dispatch software for steel traders, warehouses and transporters.")),
}
for path, n in NODES.items():
    pg = pages[path]
    name = n["name"]
    pg["title"] = f"{n['short']} | Website Design & Digital Marketing | GrowWWW"
    pg["description"] = f"SEO, website design, Google Ads and apps for businesses in {name}, Navi Mumbai. Local team {n['dist']}. {PROOF}. Free audit on WhatsApp."
    pg["intro"] = f"{name} businesses compete for the same customers searching on Google. We help you win them, from our team {n['dist']}: SEO and Google Business Profile, Google Ads, fast websites and online stores, and apps and automation."
    pg["sections"] = [s for s in pg["sections"] if s.get("h2") != "Quick answers"]
    pg["sections"].insert(0, {"h2": "Quick answers", "qa": qa(
        (f"Who is the best SEO company in {name}?", f"Choose a team that shows you real reports of calls and enquiries, not just rankings. GrowWWW has worked with Navi Mumbai businesses since 2015 and is {n['dist']}. Ask us for a free audit and judge for yourself."),
        (f"Do you cover my area of {name}?", f"Yes, all of it, including {n['landmarks']}."),
        ("How do I get more customers from Google?", "Start with a complete Google Business Profile, regular genuine reviews and a fast website with a page for each service you offer. We set all three up and report monthly on calls and enquiries."),
        ("How do I start?", f"WhatsApp {WA} or fill in the form below for a free audit of your website and Google listing."),
    )})
    faqs_front(path, qa(n["extra"], VISIT))
    pg["updated"] = TODAY

# ---------- Better titles on pages people see but rarely click ----------
upd("/products",
    title="Ready-Made Business Apps: Car Dealer, Jewellery & Bus Booking Apps, Trading Tools | GrowWWW",
    description="Ready-to-use apps and software you can launch under your own brand: car dealer app, jewellery store app with virtual try-on, bus booking app, AI call agent and trading tools. Ask for a demo.")
upd("/guides/algo-trading-software-cost-india",
    title="Algo Trading Software Cost in India (2027): Custom Bots from ₹60,000 | GrowWWW")
upd("/algo-trading/zerodha-kite-api-developer",
    title="Zerodha Kite API Developer: Custom Algo Bots from ₹60,000 | SEBI-Ready | GrowWWW",
    description="Hire a Zerodha Kite Connect API developer. Python algo trading bots with live data, GTT orders, risk limits, static IP set-up and Telegram alerts. Free strategy check; bots from ₹60,000.")
upd("/services/algo-trading",
    title="Algo Trading Software Developer in India | Custom Bots from ₹60,000 | GrowWWW",
    description="Custom algo trading bots for Zerodha, Dhan, Upstox, Angel One, TradingView, Amibroker, MT5 and IBKR: backtested, paper traded and SEBI-ready. Free strategy check; bots from ₹60,000.")
for city in ["mumbai", "bengaluru"]:
    path = f"/algo-trading-software-developer-{city}"
    name = pages[path]["city"]
    upd(path,
        title=f"Algo Trading Software Developer in {name} | Bots from ₹60K, Free Strategy Check | GrowWWW",
        description=f"Algo trading developer for {name} traders: custom bots on Zerodha, Dhan, Upstox and Angel One APIs, TradingView automation, backtesting and SEBI-ready static IP set-up. Free strategy check; bots from ₹60,000.")
upd("/algo-trading/pine-script-developer",
    title="Hire a Pine Script Developer (India) | TradingView Indicators, Strategies & Alerts | GrowWWW")
upd("/algo-trading/mt5-expert-advisor-developer",
    title="MT5 Expert Advisor Developer | Custom MQL5 EAs, Backtested, Fixed Quote | GrowWWW")
upd("/digital-marketing-agency-lucknow",
    title="Digital Marketing Agency in Lucknow | SEO & Google Maps Ranking, Local Team | GrowWWW",
    description="Digital marketing agency and SEO company in Lucknow with a local team: Google Maps ranking, local SEO, Google Ads and Instagram for Lucknow businesses. Free audit on WhatsApp.")
upd("/digital-marketing-agency-mumbai",
    title="Digital Marketing Agency in Mumbai | SEO, Google Ads & Leads | GrowWWW",
    description="Digital marketing agency and SEO company for Mumbai businesses: local SEO, Google Maps, Google Ads, Instagram and lead generation, with monthly reports of calls and enquiries. Free audit.")

json.dump(d, open(P, "w"), ensure_ascii=False, indent=2)
print("ok")
