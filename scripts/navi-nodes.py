# Four more Navi Mumbai area pages (2 Jan 2027), built on the Vashi page's layout. Safe to re-run.
import copy, json

P = "src/seo/seo.config.json"
TODAY = "2027-01-02"
d = json.load(open(P))
pages = d["pages"]
WA = "+91 84540 75281"
OFFICE = "D-3088, Bema Office Complex, Kalamboli, Panvel 410218"
PROOF = "Running since 2015, rated 4.4 on Google and 4.6 on Justdial"
base = pages["/website-design-seo-company-vashi"]


def qa(*pairs):
    return [{"q": q, "a": a} for q, a in pairs]


NODES = [
    dict(slug="nerul-seawoods", name="Nerul and Seawoods", short="SEO Company in Nerul & Seawoods",
         dist="about 20 minutes from our Kalamboli office",
         landmarks="Nerul station, the DY Patil Stadium area, Seawoods Grand Central, Palm Beach Road and Sectors 19 to 50",
         who=["Clinics, dentists and diagnostic centres", "Restaurants, cafes and cloud kitchens", "Colleges, coaching classes and schools", "Salons, gyms and fitness studios", "Real estate agents and builders"],
         cover="Nerul East and West, Seawoods, Darave, Karave, Shiravane, Juinagar and the rest of Navi Mumbai.",
         kw="SEO company in Nerul, digital marketing agency Nerul, website design Nerul, SEO company Seawoods, website designer Seawoods, web developer Nerul, Google Ads Nerul, app development Nerul",
         extra=("Do you help restaurants and cafes in Seawoods and Nerul?", "Yes: Google Maps ranking, menus and online ordering pages, review collection and Instagram ads aimed at people nearby.")),
    dict(slug="airoli-ghansoli", name="Airoli and Ghansoli", short="SEO Company in Airoli & Ghansoli",
         dist="about 40 minutes from our Kalamboli office",
         landmarks="Airoli station, the Thane-Belapur Road IT parks, Mindspace Airoli, Ghansoli, Rabale and the TTC MIDC industrial area",
         who=["IT, BPO and tech companies", "Manufacturers and MIDC industrial units", "B2B suppliers and exporters", "Clinics and hospitals", "Housing-society shops and services"],
         cover="Airoli, Ghansoli, Rabale, Mahape, Koparkhairane, Digha and the rest of Navi Mumbai.",
         kw="SEO company in Airoli, digital marketing agency Airoli, website design Airoli, SEO company Ghansoli, website designer Ghansoli, B2B website MIDC, web developer Airoli, app development Airoli",
         extra=("Do you work with MIDC manufacturers and B2B suppliers?", "Yes: product catalogue websites, enquiry forms, Google Ads for B2B searches, and simple order or dispatch software.")),
    dict(slug="kamothe", name="Kamothe", short="SEO Company in Kamothe",
         dist="about 5 minutes from our Kalamboli office",
         landmarks="Sectors 6 to 36, the Mansarovar station side, and the shops along the main Kamothe roads",
         who=["Local shops, supermarkets and pharmacies", "Clinics and diagnostic centres", "Coaching classes and preschools", "Restaurants, salons and gyms", "Builders and property agents"],
         cover="Kamothe, Kalamboli, Khandeshwar, Kharghar, Panvel and the rest of Navi Mumbai.",
         kw="SEO company in Kamothe, digital marketing Kamothe, website design Kamothe, website designer Kamothe, Google Business Profile Kamothe, web developer Kamothe",
         extra=("Can you meet me at my shop in Kamothe?", "Yes. Our office is next door in Kalamboli, so we can visit you for the audit and set-up.")),
    dict(slug="sanpada-juinagar", name="Sanpada and Juinagar", short="SEO Company in Sanpada & Juinagar",
         dist="about 25 minutes from our Kalamboli office",
         landmarks="Sanpada station, Palm Beach Road, Juinagar station and the Turbhe side",
         who=["Traders and APMC-linked businesses", "Clinics and hospitals", "Showrooms and retail shops", "Coaching classes and institutes", "Logistics and transport companies"],
         cover="Sanpada, Juinagar, Turbhe, Palm Beach Road and the rest of Navi Mumbai.",
         kw="SEO company in Sanpada, digital marketing Sanpada, website design Sanpada, SEO company Juinagar, website designer Juinagar, web developer Sanpada",
         extra=("Do you work with logistics and transport businesses near Turbhe?", "Yes: websites with quote forms, Google Business Profiles, and simple booking, tracking or dispatch software.")),
]

new_urls = []
for n in NODES:
    url = f"/website-design-seo-company-{n['slug']}"
    name = n["name"]
    pg = copy.deepcopy(base)
    pg.update({
        "title": f"{n['short']} | Website Design & Digital Marketing | GrowWWW",
        "description": f"SEO, website design, Google Ads and apps for businesses in {name}, Navi Mumbai. Local team {n['dist']}. {PROOF}. Free audit on WhatsApp.",
        "keywords": n["kw"],
        "h1": f"Website design, SEO and digital marketing in {name}",
        "intro": f"{name} businesses compete for the same customers searching on Google. We help you win them, from our team {n['dist']}: SEO and Google Business Profile, Google Ads, fast websites and online stores, and apps and automation.",
        "service": f"Website design, SEO and digital marketing in {name}",
        "areaServed": [{"@type": "Place", "name": f"{name}, Navi Mumbai"}, {"@type": "City", "name": "Navi Mumbai"}],
        "published": TODAY, "updated": TODAY,
    })
    for s in pg["sections"]:
        h = s["h2"]
        if h == "Quick answers":
            s["qa"] = qa(
                (f"Who is the best SEO company in {name}?", f"Choose a team that shows you real reports of calls and enquiries, not just rankings. GrowWWW has worked with Navi Mumbai businesses since 2015 and is {n['dist']}. Ask us for a free audit and judge for yourself."),
                (f"Do you cover my area of {name}?", f"Yes, all of it, including {n['landmarks']}."),
                ("How do I get more customers from Google?", "Start with a complete Google Business Profile, regular genuine reviews and a fast website with a page for each service you offer. We set all three up and report monthly on calls and enquiries."),
                ("How do I start?", f"WhatsApp {WA} or fill in the form below for a free audit of your website and Google listing."),
            )
        elif h.startswith("Services for"):
            s["h2"] = f"Services for {name} businesses"
            for l in s["links"]:
                l["label"] = l["label"].replace("Vashi", name)
        elif h.startswith("Who we help"):
            s["h2"] = f"Who we help in {name}"
            s["bullets"] = n["who"]
        elif h == "How we get you more local enquiries":
            for st in s["steps"]:
                st["title"] = st["title"].replace("Vashi", name)
                st["text"] = st["text"].replace("Vashi", name)
        elif h == "Areas we cover":
            s["paras"] = [n["cover"], f"Our office is in Kalamboli, Navi Mumbai. We meet {name} clients in person when it helps and work over phone, WhatsApp and video the rest of the time."]
    pg["faqs"] = qa(n["extra"], ("Is there an office I can visit in Navi Mumbai?", f"Yes. Our team works from {OFFICE}, Monday to Friday, 8 AM to 8 PM. WhatsApp {WA} to fix a time, or we can come to you."))
    assert "Vashi" not in json.dumps({k: v for k, v in pg.items() if k != "related"}), url
    pages[url] = pg
    new_urls.append(url)

# Cross-link: each new page links to its neighbours; existing area pages and the Navi Mumbai pages link to the new ones.
areas = [u for u in pages if u.startswith("/website-design-seo-company-") and pages[u].get("topic") == "area"]
for u in new_urls:
    pages[u]["related"] = [x for x in areas if x != u][:4] + ["/digital-marketing-agency-navi-mumbai"]
for u in areas + ["/digital-marketing-agency-navi-mumbai", "/web-design-company-navi-mumbai"]:
    if u in new_urls:
        continue
    r = pages[u].setdefault("related", [])
    for x in new_urls:
        if x not in r:
            r.append(x)

json.dump(d, open(P, "w"), ensure_ascii=False, indent=2)
print(new_urls, len(areas))
