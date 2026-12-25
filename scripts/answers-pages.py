# Adds the ten buyer-question pages (/answers/...) to src/seo/seo.config.json.
# Run once: python3 scripts/answers-pages.py  (re-running replaces the same pages).
import json

P = "src/seo/seo.config.json"
TODAY = "2026-12-25"


def page(url, *, title, description, keywords, h1, label, intro, base, form, related, groups):
    sections = []
    for h2, cta, qa in groups:
        sections.append({"h2": h2, "qa": [{"q": q, "a": a} for q, a in qa], "cta": cta})
    return url, {
        "title": title, "description": description, "keywords": keywords, "h1": h1, "label": label,
        "intro": intro, "topic": "guide", "serviceBase": base, "formService": form,
        "published": TODAY, "updated": TODAY, "priority": 0.7, "sections": sections, "related": related,
    }


PAGES = [
    # ---------------------------------------------------------------- ALGO: cost
    page("/answers/algo-trading-software-price",
        title="Algo Trading Software Price in India: 10 Questions Answered | GrowWWW",
        description="Straight answers on algo trading software price in India: custom bot cost, monthly charges, TradingView, Pine Script and MT5 costs, static IP and server costs.",
        keywords="algo trading software price, algo trading software price India, algo trading charges, trading bot cost India, custom algo cost, pine script developer cost, mt5 ea development cost",
        h1="Algo Trading Software Price in India: Your Questions Answered",
        label="Algo trading price questions",
        intro="The ten questions traders ask most before paying for algo trading software, answered plainly by the team that builds it. Every build gets a fixed written quote after a free call.",
        base="/services/algo-trading", form="Algo trading software",
        related=["/answers/hire-algo-trading-developer", "/guides/algo-trading-software-cost-india", "/guides/is-algo-trading-legal-in-india", "/algo-trading/tradingview-to-zerodha-dhan-automation"],
        groups=[
            ("What it costs to build", "Get a fixed quote for your strategy", [
                ("What is the price of algo trading software in India?",
                 "There is no fixed price because strategies differ so much. A bot that sends one TradingView alert to your broker is a small job; a multi-leg options system with backtesting and a dashboard is a much bigger build. GrowWWW sends a fixed written quote after a free call, with running costs listed separately, so you know the full cost before any work starts."),
                ("How much does a custom trading bot cost compared with a ready-made one?",
                 "A ready-made bot can look cheaper, but you can't see or change its logic, and SEBI now requires third-party algo providers to be empanelled with the exchange. A custom bot trades your exact rules, runs from your own account and you own the code, so it keeps its value as your strategy changes. See [ready-made vs custom bots](/guides/trading-bot-development-cost)."),
                ("What does it cost to automate TradingView alerts to Zerodha or Dhan?",
                 "This is usually one of the smaller algo builds: your alert goes to your own server, which places the order through your broker's official API. The price depends on how many alerts, instruments and order types you need. Read [how TradingView to broker automation works](/algo-trading/tradingview-to-zerodha-dhan-automation)."),
                ("How much does a Pine Script indicator or strategy cost?",
                 "Converting or fixing one indicator costs far less than a full strategy with entries, exits, alerts and backtest settings. Send us the rules or the script and we reply with a fixed price. More on our [Pine Script development](/algo-trading/pine-script-developer)."),
            ]),
            ("Platforms and add-ons", "Ask for a price on your platform", [
                ("What does an MT5 Expert Advisor cost?",
                 "It depends on the entry and exit rules, money management, number of symbols and whether you need a dashboard on the chart. A simple EA is a short project; a multi-strategy EA with filters takes longer. See [MT5 Expert Advisor development](/algo-trading/mt5-expert-advisor-developer)."),
                ("How much does backtesting my strategy cost?",
                 "A quick check on one instrument costs little; years of data, walk-forward tests and options backtests cost more because they need extra data and testing time. Backtesting first is often the best money you spend, because it shows whether the strategy is worth automating. More on [backtesting software](/algo-trading/backtesting-software-development)."),
                ("How much does an options trading bot cost?",
                 "Options bots cost more than single-instrument bots because they need strike selection, multi-leg orders, adjustments and tighter risk checks. Share your rules and we quote a fixed price. Read about our [options trading bots](/algo-trading/options-trading-bot-developer)."),
            ]),
            ("Monthly costs after it's built", "Plan my running costs with GrowWWW", [
                ("What are the monthly charges for running an algo?",
                 "Most monthly costs go to other companies, not the developer: your broker's API plan if you need its data (Zerodha's full Kite Connect plan is ₹500 per app per month at the time of writing), a small cloud server, and a paid TradingView plan if you use webhook alerts. Ongoing support from us is optional and agreed up front."),
                ("Do I need to pay for a static IP and a server under SEBI's rules?",
                 "Yes, in most cases. Since 1 April 2026, orders through a broker API must come from a static IP registered with your broker, and most home connections don't have one. A small cloud server with a fixed IP is the usual answer, and we set it up and register it with you."),
                ("How can I keep the cost of my algo down?",
                 "Write your rules down clearly before the first call, start with one instrument and one broker, and use TradingView or Amibroker signals if you already pay for them. Paper trade for a few weeks before adding features you may not need."),
            ]),
        ]),
    # ---------------------------------------------------------------- ALGO: hiring
    page("/answers/hire-algo-trading-developer",
        title="Hiring an Algo Trading Developer in India: 10 Questions Answered | GrowWWW",
        description="What to ask before hiring an algo trading developer in India: SEBI compliance, source code, confidentiality, brokers supported, static IP setup, timelines and support.",
        keywords="algo trading developer, algo developer near me, hire algo developer India, algo trading software developer, zerodha api developer, sebi compliant algo",
        h1="Hiring an Algo Trading Developer: Your Questions Answered",
        label="Hiring an algo developer",
        intro="Before you share your strategy or pay a developer, these are the questions worth asking. Here are our straight answers.",
        base="/services/algo-trading", form="Algo trading software",
        related=["/answers/algo-trading-software-price", "/guides/how-to-choose-algo-developer-india", "/algo-trading/zerodha-kite-api-developer", "/guides/is-algo-trading-legal-in-india"],
        groups=[
            ("Choosing the right developer", "Talk to an algo developer", [
                ("How do I choose an algo trading developer?",
                 "Look for someone who asks about your rules and risk limits before talking price, explains SEBI's broker and static IP rules, shows backtest results honestly and hands you the code. Avoid anyone promising returns. Our [12-point checklist](/guides/how-to-choose-algo-developer-india) covers what to ask."),
                ("Is a bot you build SEBI-compliant?",
                 "We build it the way SEBI's retail algo framework expects for traders' own strategies: orders go through your broker's official API from a static IP registered with your broker, and we follow your broker's algo process. Under the framework, strategies placing fewer than 10 orders a second don't need separate exchange registration. Read [is algo trading legal in India](/guides/is-algo-trading-legal-in-india)."),
                ("Which brokers do you work with?",
                 "Zerodha (Kite Connect), Dhan, Upstox, Angel One and other Indian brokers with official APIs, plus Interactive Brokers, MT4/MT5 and crypto exchanges for traders abroad. Tell us your broker in the first message."),
                ("Do you work with traders outside Mumbai?",
                 "Yes. Most of our algo clients work with us over phone, WhatsApp and screen-share from anywhere in India and abroad. Our offices are in Navi Mumbai, Mumbai and Lucknow."),
            ]),
            ("Your strategy, your code", "Discuss my strategy in confidence", [
                ("Do I get the source code?",
                 "Yes. You pay for a custom build, so the code is yours and it runs on a server and broker account you control."),
                ("Will my strategy be kept confidential?",
                 "Yes. We use your rules only to build your software and never share or reuse them, and you can ask us to sign a non-disclosure agreement before you share the full strategy."),
                ("Can I test the bot before trading real money?",
                 "Yes, and you should. We backtest the rules on past data, then run the bot in paper-trading or very small size for a few weeks before you scale up."),
            ]),
            ("Timelines and support", "Get a timeline and fixed quote", [
                ("How long does it take to build a trading bot?",
                 "A TradingView-to-broker automation or a single indicator is usually a short project; a full strategy with backtesting, risk limits and alerts takes longer. You get a delivery date with the fixed quote."),
                ("Do you set up the static IP and cloud server?",
                 "Yes. We set up a small cloud server with a fixed IP, help you register it with your broker and deploy the bot there, so it runs even when your computer is off."),
                ("What happens when my broker changes its API?",
                 "Brokers and exchanges change APIs, contract details and rules from time to time. With optional monthly support we keep the bot updated; without it, we fix changes as a separate small job."),
            ]),
        ]),
    # ---------------------------------------------------------------- APPS: cost
    page("/answers/mobile-app-development-cost",
        title="Mobile App Development Cost in India: 10 Questions Answered | GrowWWW",
        description="Clear answers on mobile app cost in India: Android vs iPhone, ecommerce and booking apps, car dealer and jewellery apps, store fees and monthly costs after launch.",
        keywords="mobile app development cost India, app development cost, android app cost, ecommerce app cost India, car showroom app, jewellery app, trading app development cost",
        h1="Mobile App Development Cost in India: Your Questions Answered",
        label="App cost questions",
        intro="The cost questions business owners ask before building an app, answered plainly. For an instant estimate, try our app cost calculator, linked below.",
        base="/services/mobile-app-development", form="Mobile app (Android / iOS)",
        related=["/answers/hire-mobile-app-developer", "/guides/app-development-cost-india", "/our-apps", "/car-dealer-app-development"],
        groups=[
            ("What an app costs to build", "Get a fixed quote for your app", [
                ("How much does mobile app development cost in India?",
                 "It depends mainly on the screens and features: a catalogue app with enquiries costs much less than an app with ordering, payments and live tracking. Pick your features in our [app cost calculator](/guides/app-development-cost-india) for an estimated range and timeline; we confirm the price in a fixed written quote."),
                ("Does an Android and iPhone app cost double?",
                 "No. We build with Flutter, so one codebase runs on both. Adding iPhone usually adds a small share for testing and App Store publishing, not a second full build."),
                ("How much does an ecommerce or ordering app cost?",
                 "An ordering app needs a catalogue, cart, payments, order tracking and an admin panel for your team. Starting from our ready-made ordering base brings the cost down compared with building from scratch."),
                ("Can a ready-made base make my app cheaper?",
                 "Yes. We have working bases for ordering, booking, catalogue, bus booking, car dealer and jewellery apps. You pay for your branding and changes rather than everything from zero, and you can try a demo before you decide."),
            ]),
            ("Apps for your industry", "Ask for a demo and quote", [
                ("How much does a car showroom or car dealer app cost?",
                 "We start from our working car dealer app with stock, photos, filters, EMI calculator and WhatsApp enquiries, so most of the cost is your branding and changes. A branded app is usually ready to test in 2 to 3 weeks. See the [car dealer app](/car-dealer-app-development)."),
                ("How much does a jewellery store app cost?",
                 "Our jewellery app base includes a catalogue, virtual try-on and store visit or video call booking, so you pay mainly for your branding and catalogue setup. See the [jewellery app](/jewellery-app-development)."),
                ("How much does a trading app cost?",
                 "A public trading app sits at the top of the range: live market data, a broker connection, secure logins and fast order handling, plus market-data and broker fees every month. If you want software that trades your own strategy instead, see [algo trading software price](/answers/algo-trading-software-price)."),
            ]),
            ("Costs after launch", "Plan my app budget with GrowWWW", [
                ("What are the monthly costs after my app is live?",
                 "Mainly server or cloud hosting for the app's data and admin panel, SMS for OTP logins, WhatsApp messages if the app sends them, and payment gateway fees on each transaction (usually around 2% on standard plans). Updates or new features are optional and quoted separately."),
                ("What are the Google Play and App Store fees?",
                 "Google Play charges a one-time US$25 developer registration. Apple's Developer Program costs US$99 a year, which you need to publish on the App Store."),
                ("Does adding AI chat or smart features raise the cost?",
                 "Yes, a little. Using an existing AI service for chat, search or suggestions adds build time and a small usage fee per month; training your own AI model costs much more and is rarely needed by small businesses."),
            ]),
        ]),
    # ---------------------------------------------------------------- APPS: hiring
    page("/answers/hire-mobile-app-developer",
        title="Hiring a Mobile App Development Company: 10 Questions Answered | GrowWWW",
        description="What to ask before hiring an app development company in Navi Mumbai, Mumbai or anywhere in India: timelines, code ownership, demos, Play Store publishing, payments and support.",
        keywords="mobile app development company in navi mumbai, app development company mumbai, hire app developer India, android app development company, app developer near me",
        h1="Hiring an App Development Company: Your Questions Answered",
        label="Hiring an app developer",
        intro="Choosing who builds your app matters more than the price. Here are honest answers to the questions you should ask any app company, including us.",
        base="/services/mobile-app-development", form="Mobile app (Android / iOS)",
        related=["/answers/mobile-app-development-cost", "/our-apps", "/app-development-company-navi-mumbai", "/guides/app-development-cost-india"],
        groups=[
            ("Choosing an app company", "Talk to our app team", [
                ("How do I choose a mobile app development company in Navi Mumbai or Mumbai?",
                 "Ask to install apps they have actually published, check that they will publish under your own store account, and get a fixed quote with a written scope and milestones. GrowWWW has [six apps live on Google Play](/our-apps) and offices in Navi Mumbai, Mumbai and Lucknow."),
                ("Can I see a demo before I pay?",
                 "Yes. We have demo apps for car dealers, bus operators, jewellery stores, clothing try-on and housing societies that you can install on an Android phone. Message us on WhatsApp and we send the right one."),
                ("Do you work with businesses outside Mumbai?",
                 "Yes. We build apps for clients across India and abroad, working over phone, WhatsApp and video calls."),
            ]),
            ("Ownership and publishing", "Ask about ownership and publishing", [
                ("Who owns the app and the code?",
                 "You do. We publish the app under your own Google Play and Apple developer accounts, so the app, its listing and its customers stay yours."),
                ("Do you publish the app on Google Play and the App Store for me?",
                 "Yes. We prepare the store listing, screenshots, privacy policy and data-safety answers, submit the app and handle the review."),
                ("Can my team update products and prices without a developer?",
                 "Yes. Our apps come with a simple admin panel, and content can update inside the app without a new store release."),
            ]),
            ("Timelines, payments and support", "Get a timeline and fixed quote", [
                ("How long does it take to build an app?",
                 "A branded app built on one of our ready-made bases is usually ready to test in 2 to 3 weeks; apps with payments, bookings and custom features take longer. You get a delivery date in the quote."),
                ("How do payments work?",
                 "You get a fixed quote with milestones, so you pay in stages as the work is delivered. Startups and small businesses can [start small and pay in milestones](/offers/startup-small-business)."),
                ("What support do I get after launch?",
                 "We fix bugs, update the app for new Android and iOS versions and add features when you need them. Ongoing support is agreed up front, so there are no surprise bills."),
                ("What do you need from me to start?",
                 "Your logo, the main things customers should do in the app, and a list of products or services. A short call is enough for us to send the scope and quote."),
            ]),
        ]),
    # ---------------------------------------------------------------- WEB APPS: cost
    page("/answers/web-app-development-cost",
        title="Web App, CRM and AI Automation Cost in India: 10 Questions Answered | GrowWWW",
        description="Answers on web app development cost in India: SaaS MVPs, custom CRM and ERP, AI and WhatsApp automation, Tally integration, hidden costs and outsourcing to India.",
        keywords="web app development cost India, saas mvp cost, custom crm cost, ai automation cost, whatsapp automation cost, software development cost India, outsource software development India",
        h1="Web App and Software Development Cost: Your Questions Answered",
        label="Web app cost questions",
        intro="What custom software, web apps and AI automation really cost, answered plainly for business owners and founders in India and abroad.",
        base="/services/software-solutions", form="Custom software / CRM",
        related=["/answers/hire-software-development-company", "/services/automations", "/tally-whatsapp-integration", "/international"],
        groups=[
            ("What software costs to build", "Get a fixed quote for your software", [
                ("How much does web app development cost in India?",
                 "It depends on the number of screens and user roles, the data and workflows involved, and connections to other tools like payments, WhatsApp or Tally. A simple internal tool costs far less than a multi-user SaaS product. We send a fixed written quote after a short call."),
                ("How much does a SaaS MVP cost?",
                 "An MVP should cover only the core job your first customers will pay for, plus logins, billing and an admin view. Keeping it that small is the biggest saving, and you add features once real users ask for them."),
                ("How much does a custom CRM or ERP cost?",
                 "It depends on your process: leads and follow-ups only, or also quotes, orders, stock and accounts. A custom system fits how you work and has no per-user fees, while ready-made CRMs charge every month for each user."),
                ("Is fixed price or hourly better?",
                 "For a clear scope, fixed price protects you from surprises, so that's how we quote most projects. Open-ended work like ongoing changes suits a monthly or hourly arrangement agreed in advance."),
            ]),
            ("Automation and AI", "Ask what we can automate for you", [
                ("How much does AI automation cost for a small business?",
                 "Many useful automations are small jobs: replying to WhatsApp enquiries, following up leads, booking appointments or updating Google Sheets and your CRM automatically. The price depends on how many steps and tools are involved; AI services add a small monthly usage fee."),
                ("How much does WhatsApp automation cost?",
                 "The build is a one-time cost, and WhatsApp's official Business API charges per conversation or message on top, depending on the message type. We set it up on your own WhatsApp Business account."),
                ("How much does Tally integration cost?",
                 "Connecting Tally to WhatsApp, a website or another system depends on what data moves and how often. See our [Tally and WhatsApp integration](/tally-whatsapp-integration) work."),
            ]),
            ("Hidden and ongoing costs", "Plan my software budget", [
                ("What hidden costs should I watch for?",
                 "Hosting, third-party services like SMS, WhatsApp and payment gateways, AI usage fees, and changes requested after the scope is agreed. We list running costs in the quote so nothing appears later."),
                ("How much does software maintenance cost?",
                 "Ongoing support covers fixes, security updates and small changes, and is agreed up front as an optional monthly or per-job arrangement."),
                ("How much can a UK or US company save by outsourcing to India?",
                 "Indian rates are usually a fraction of UK and US agency rates for the same work. With GrowWWW you get a fixed quote, calls in your working hours and a single point of contact. See [software development for international clients](/international)."),
            ]),
        ]),
    # ---------------------------------------------------------------- WEB APPS: hiring
    page("/answers/hire-software-development-company",
        title="Hiring a Software Development Company: 10 Questions Answered | GrowWWW",
        description="What to ask before hiring a software development or AI automation company in Navi Mumbai, Mumbai or India: timelines, code ownership, data security, integrations and support.",
        keywords="software development company in navi mumbai, ai automation company navi mumbai, hire software developers India, custom software company Mumbai, ai automation agency near me",
        h1="Hiring a Software Development Company: Your Questions Answered",
        label="Hiring a software company",
        intro="The questions to settle before you hire anyone to build your software or automation, with our straight answers.",
        base="/services/software-solutions", form="Custom software / CRM",
        related=["/answers/web-app-development-cost", "/software-development-company-navi-mumbai", "/ai-automation-company-navi-mumbai", "/international/software-development-company-uk"],
        groups=[
            ("Choosing a software company", "Talk to our software team", [
                ("How do I choose a software development company in Navi Mumbai or Mumbai?",
                 "Ask how they will understand your process before quoting, see software they have shipped, and insist on a written scope, fixed price, milestones and code ownership. GrowWWW has built software for businesses since 2015, with offices in Navi Mumbai, Mumbai and Lucknow."),
                ("Can you connect the software to the tools we already use?",
                 "Yes. We connect to WhatsApp, Google Sheets, Tally, payment gateways, email and your existing website or CRM, so your team doesn't retype data."),
                ("Can we start small and grow later?",
                 "Yes, and we recommend it. Start with the one workflow that saves the most time, then add modules once your team is using it."),
            ]),
            ("Ownership and safety", "Ask about ownership and security", [
                ("Who owns the code?",
                 "You do. You pay for a custom build, so the code and data belong to your business."),
                ("How do you keep our data secure?",
                 "Data is encrypted in transit, each user gets only the access they need, and we host on reputable cloud providers. We collect only the data the software needs."),
                ("Do you work with clients in the UK, US and Europe?",
                 "Yes. We work in your time zone for calls, send progress updates in writing and quote in your currency. See our pages for the [UK](/international/software-development-company-uk) and the [USA](/international/software-development-company-usa)."),
            ]),
            ("Timelines, payments and support", "Get a timeline and fixed quote", [
                ("How long does custom software take?",
                 "A single automation can take days; a CRM or web app with several roles takes weeks to a few months. You get a delivery plan with milestones in the quote."),
                ("Can we see a demo before signing?",
                 "Yes. We show working examples of similar software and, for larger projects, a clickable design before development starts."),
                ("How do payments work?",
                 "Payments follow milestones in a fixed quote, so you pay as each part is delivered and approved."),
                ("What support do we get after launch?",
                 "Bug fixes, updates and new features, on an optional monthly plan or per job, agreed before launch."),
            ]),
        ]),
    # ---------------------------------------------------------------- WEBSITES: cost
    page("/answers/website-development-cost",
        title="Website Cost in India (2026): 10 Questions Answered | GrowWWW",
        description="Answers on website cost in India: small business and ecommerce website price, yearly domain and hosting costs, redesigns, landing pages and whether SEO is included.",
        keywords="website development cost India, website price for small business, ecommerce website cost India, website design cost, website redesign cost, landing page cost",
        h1="Website Cost in India: Your Questions Answered",
        label="Website cost questions",
        intro="What a business website really costs in 2026, including the yearly costs nobody mentions upfront.",
        base="/services/web-design", form="Website design & development",
        related=["/answers/hire-website-designer", "/services/web-design", "/web-design-company-navi-mumbai", "/services/digital-marketing"],
        groups=[
            ("What a website costs", "Get a fixed quote for your website", [
                ("How much does a website cost in India in 2026?",
                 "It depends on the number of pages, features like online payments or a product catalogue, and who writes the content. A simple business website costs far less than an online store with hundreds of products. We send a written quote with a clear scope and no hidden charges."),
                ("What is the price of a small business website?",
                 "A small business site usually needs a home page, services, about, contact and a page for each main service or location. The price depends mainly on how many of those pages you need and whether we write the content."),
                ("How much does an ecommerce website cost?",
                 "An online store needs a catalogue, cart, payment gateway, delivery settings and order management. The number of products and any custom features set the price, and payment gateways charge a small fee on each sale."),
                ("How much does a website redesign cost?",
                 "Usually less than a new site, because content and structure already exist. We keep the pages Google already ranks so you don't lose traffic in the move."),
            ]),
            ("What's included", "Ask what's included for your business", [
                ("Is SEO included in the website price?",
                 "The basics are: every site we build is mobile-friendly, fast and set up with proper titles, structured data and a sitemap, and we help you set up Google Search Console and your Google Business Profile. Ongoing SEO to climb rankings is a separate monthly service."),
                ("How much does a landing page for Google or Meta ads cost?",
                 "A single focused page costs much less than a full website, and it usually converts ad clicks better than sending people to your home page."),
                ("Is WordPress or a custom-coded website cheaper?",
                 "WordPress with a theme can be cheaper upfront; a custom-coded site is usually faster, more secure and needs fewer plugin updates. We recommend what suits your budget and how you will update it."),
            ]),
            ("Yearly costs", "Plan my website budget", [
                ("What are the yearly costs of a website?",
                 "A domain name and hosting every year, plus optional maintenance for updates and backups. We list these in the quote, and the domain is registered in your name."),
                ("What does Google Business Profile setup cost?",
                 "Setting up and optimising your Google Business Profile is a small job and one of the fastest ways to appear in local and near-me searches. Google doesn't charge for the profile itself."),
                ("Can I start with a small site and add more later?",
                 "Yes. Many clients start with the essential pages and add service, location and product pages as the business grows."),
            ]),
        ]),
    # ---------------------------------------------------------------- WEBSITES: hiring
    page("/answers/hire-website-designer",
        title="Hiring a Website Design Company in Navi Mumbai: 10 Questions Answered | GrowWWW",
        description="What to ask before hiring a website development company in Navi Mumbai, Vashi, Panvel or Ulwe: timelines, ownership, Google ranking, speed, editing and support.",
        keywords="website development company in navi mumbai, website designer in panvel, website design company vashi, website development company ulwe, best web development company navi mumbai",
        h1="Hiring a Website Design Company: Your Questions Answered",
        label="Hiring a website designer",
        intro="Ten honest answers to the questions you should ask any website company in Navi Mumbai, Mumbai or anywhere in India before you pay an advance.",
        base="/services/web-design", form="Website design & development",
        related=["/answers/website-development-cost", "/web-design-company-navi-mumbai", "/website-design-seo-company-kalamboli-panvel", "/website-design-seo-company-vashi"],
        groups=[
            ("Choosing a website company", "Talk to our website team", [
                ("How do I choose the best website development company in Navi Mumbai?",
                 "Look at sites they've built, check how fast those sites load on a phone, and ask for a written scope, timeline and fixed price. Confirm the domain will be in your name. Our Navi Mumbai office is in Kalamboli, and we work with businesses across [Navi Mumbai](/web-design-company-navi-mumbai)."),
                ("Do you design websites for businesses in Panvel, Vashi and Ulwe?",
                 "Yes. We work with businesses across [Kalamboli and Panvel](/website-design-seo-company-kalamboli-panvel), [Vashi](/website-design-seo-company-vashi), [Ulwe](/website-design-seo-company-ulwe) and the rest of Navi Mumbai, and with clients across India."),
                ("What do you need from me to start?",
                 "Your logo, a list of services, photos if you have them and a few websites you like. We can write the content for you."),
            ]),
            ("Google, speed and ownership", "Ask how we'd get you found on Google", [
                ("Will my website show up on Google and in AI answers?",
                 "We build every site to be found: fast pages, proper titles, structured data, a sitemap and clear answers to the questions customers search. Ranking for competitive searches also needs ongoing SEO, which we offer as a monthly service."),
                ("Will my website be fast on mobile phones?",
                 "Yes. Most visitors come from phones, so we build mobile-first and keep pages light."),
                ("Who owns the domain and the website?",
                 "You do. The domain is registered in your name and you get the files and logins."),
                ("Can I update the website myself?",
                 "Yes. We can add an admin panel for products, offers and blog posts, or make changes for you on a support plan."),
            ]),
            ("Timelines, payments and support", "Get a timeline and fixed quote", [
                ("How long does it take to build a website?",
                 "Timelines depend on scope and how quickly content is ready. We share a written timeline with milestones along with your quote, before any work starts."),
                ("How do payments work?",
                 "A fixed quote with milestones, so you pay in stages as the work is delivered."),
                ("What support do I get after launch?",
                 "Updates, backups, security fixes and changes, on an optional support plan agreed up front. We reply to every enquiry within 24–48 hours."),
            ]),
        ]),
    # ---------------------------------------------------------------- LEAD GEN: cost
    page("/answers/lead-generation-cost",
        title="Lead Generation, SEO and Google Ads Cost in India: 10 Questions Answered | GrowWWW",
        description="Answers on lead generation cost in India: SEO and local SEO pricing, Google and Meta ads budgets, cost per lead, Google Business Profile and how long results take.",
        keywords="lead generation cost India, seo cost India, local seo services navi mumbai, google ads cost, digital marketing agency in navi mumbai, cost per lead, ppc management cost",
        h1="Lead Generation and SEO Cost: Your Questions Answered",
        label="Lead generation cost questions",
        intro="What it costs to get more enquiries from Google, Maps and social media, and how long it takes, answered without the jargon.",
        base="/services/digital-marketing", form="SEO & Google ranking",
        related=["/answers/hire-lead-generation-agency", "/services/digital-marketing", "/digital-marketing-agency-navi-mumbai", "/answers/website-development-cost"],
        groups=[
            ("SEO and local search", "Get a lead generation plan and quote", [
                ("How much does SEO cost in India?",
                 "SEO is usually a monthly service, and the price depends on how competitive your searches are, how many services and locations you target, and how much content is needed. Local SEO for one area costs less than ranking across India."),
                ("How much does local SEO for Navi Mumbai or Mumbai cost?",
                 "Local SEO focuses on your Google Business Profile, location pages, reviews and local listings, so it usually costs less than national SEO and brings calls from nearby customers faster."),
                ("Is Google Business Profile optimisation worth paying for?",
                 "Yes, for any business serving local customers. A complete, active profile with the right categories, services, photos and reviews is often the cheapest source of calls and direction requests. Google doesn't charge for the profile itself."),
                ("How long does SEO take to bring enquiries?",
                 "Usually a few months for competitive searches; Google Maps and less competitive searches can move sooner. Anyone promising a guaranteed number-one ranking can't deliver it, because nobody controls Google's results."),
            ]),
            ("Ads and cost per lead", "Ask for an ad budget plan", [
                ("How much should I spend on Google Ads?",
                 "Google has no minimum budget. Start with a daily budget you're comfortable with, measure the calls and form enquiries it brings, then increase spend on the keywords that produce customers. Ad spend is paid to Google; our management fee is separate."),
                ("How much do Meta (Facebook and Instagram) ads cost?",
                 "Meta also has no fixed minimum; you set a daily budget. Meta ads work well for offers, local awareness and visual products, while Google Ads catches people already searching for your service."),
                ("What is a good cost per lead?",
                 "It depends on your industry and how much a customer is worth to you. We track calls and enquiries from every campaign, so you can see your real cost per lead and keep only what pays."),
            ]),
            ("Getting the most for your budget", "Plan my lead generation budget", [
                ("Do I need a new website for lead generation?",
                 "Not always, but ads and SEO send people to your site, so a slow page or a hidden contact button wastes money. Often one fast landing page per service is enough to start."),
                ("Can I start with a small budget?",
                 "Yes. Start with Google Business Profile and one service page or ad campaign, measure the results, then grow what works."),
                ("How will I know if it's working?",
                 "You get a plain-language report every month showing calls, enquiries and where they came from, not just clicks and impressions."),
            ]),
        ]),
    # ---------------------------------------------------------------- LEAD GEN: hiring
    page("/answers/hire-lead-generation-agency",
        title="Hiring a Digital Marketing and SEO Agency in Navi Mumbai: 10 Questions Answered | GrowWWW",
        description="What to ask before hiring a digital marketing, SEO or lead generation agency in Navi Mumbai, Vashi or Mumbai: guarantees, reporting, contracts, ads accounts and results.",
        keywords="digital marketing agency in navi mumbai, seo company in navi mumbai, seo company in vashi, seo agency navi mumbai, best digital marketing agency navi mumbai, ppc management services navi mumbai",
        h1="Hiring a Digital Marketing and SEO Agency: Your Questions Answered",
        label="Hiring a marketing agency",
        intro="The questions to ask any digital marketing or SEO agency in Navi Mumbai or Mumbai before you sign, and our honest answers.",
        base="/services/digital-marketing", form="SEO & Google ranking",
        related=["/answers/lead-generation-cost", "/digital-marketing-agency-navi-mumbai", "/website-design-seo-company-vashi", "/services/digital-marketing"],
        groups=[
            ("Choosing an agency", "Talk to our marketing team", [
                ("How do I choose the best digital marketing agency in Navi Mumbai?",
                 "Ask how they will measure calls and enquiries, not just traffic; check their own Google presence; and avoid anyone who guarantees rankings. GrowWWW is based in Kalamboli, Navi Mumbai, and has helped businesses grow online since 2015."),
                ("Do you work with businesses in Vashi, Ulwe, Panvel and Kharghar?",
                 "Yes. We run SEO, Google Business Profile and ads for businesses across Navi Mumbai and Mumbai, and for clients across India."),
                ("Can you guarantee first position on Google?",
                 "No one honestly can, because Google decides its results. What we commit to is the work that moves rankings, and transparent reports on the calls and enquiries it brings."),
            ]),
            ("Accounts, contracts and reporting", "Ask how our reporting works", [
                ("Who owns the Google Ads and analytics accounts?",
                 "You do. Ads, Analytics, Search Console and Business Profile are set up in your name, and we work in them as managers."),
                ("Do I need to sign a long contract?",
                 "No long lock-in is needed. SEO needs a few months to show results, so we agree a starting period and a monthly plan you can review."),
                ("What reports will I get?",
                 "A monthly plain-language report on calls, form enquiries, rankings and ad spend, and what we'll do next."),
            ]),
            ("Getting started", "Get a lead generation plan and quote", [
                ("What do you need from me to start?",
                 "Access to your website, Google Business Profile and any ad accounts, your main services and the areas you serve. We start with a review of where your enquiries come from today."),
                ("Do you also build the website and landing pages?",
                 "Yes. We design websites, landing pages and apps, so the pages your ads and SEO send people to are fast and built to convert."),
                ("How soon can campaigns start?",
                 "Google Business Profile fixes and ad campaigns can start within days of access; SEO work starts immediately but takes a few months to show in rankings."),
                ("Do you run social media marketing too?",
                 "Yes. We plan posts and run Instagram and Facebook campaigns alongside Google, so every channel points people to the same enquiry form."),
            ]),
        ]),
]

d = json.load(open(P))
for url, cfg in PAGES:
    d["pages"][url] = cfg
# Link each service page to its two answer pages.
links = {
    "/services/algo-trading": ["/answers/algo-trading-software-price", "/answers/hire-algo-trading-developer"],
    "/services/mobile-app-development": ["/answers/mobile-app-development-cost", "/answers/hire-mobile-app-developer"],
    "/services/software-solutions": ["/answers/web-app-development-cost", "/answers/hire-software-development-company"],
    "/services/automations": ["/answers/web-app-development-cost"],
    "/services/web-design": ["/answers/website-development-cost", "/answers/hire-website-designer"],
    "/services/digital-marketing": ["/answers/lead-generation-cost", "/answers/hire-lead-generation-agency"],
    "/web-design-company-navi-mumbai": ["/answers/hire-website-designer"],
    "/digital-marketing-agency-navi-mumbai": ["/answers/hire-lead-generation-agency"],
    "/app-development-company-navi-mumbai": ["/answers/hire-mobile-app-developer"],
    "/guides/algo-trading-software-cost-india": ["/answers/algo-trading-software-price"],
    "/guides/app-development-cost-india": ["/answers/mobile-app-development-cost"],
}
for page_url, extra in links.items():
    p = d["pages"].get(page_url)
    if p is None:
        print("missing", page_url); continue
    rel = p.setdefault("related", [])
    for e in extra:
        if e not in rel:
            rel.append(e)
json.dump(d, open(P, "w"), ensure_ascii=False, indent=2)
open(P, "a").write("\n")
print(len(PAGES), "pages,", sum(len(x["qa"]) for _, c in PAGES for x in c["sections"]), "answers")
