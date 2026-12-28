# UP pharmacy website pages (UP FSDA order of 1 October 2026). Run: python3 scripts/pharmacy-pages.py
import json

P = "src/seo/seo.config.json"
TODAY = "2026-12-29"
d = json.load(open(P))
pages = d["pages"]
WA = "+91 84540 75281"


def qa(*pairs):
    return [{"q": q, "a": a} for q, a in pairs]


SERVICE = "/pharmacy-website-up-fsda"
GUIDE = "/guides/up-fsda-pharmacy-website-rule"

pages[SERVICE] = {
    "topic": "platform", "serviceBase": "/services/web-design", "priority": 0.9,
    "formService": "Website design & development",
    "title": "Pharmacy Website for UP Medical Stores (FSDA Order) | From ₹4,999 | GrowWWW",
    "description": "Website for UP medical stores and hospital pharmacies under the FSDA order: licence, pharmacist, weekly stock, price list and counter QR code. From ₹4,999 + GST. Lucknow team.",
    "keywords": "pharmacy website UP, medical store website FSDA, FSDA website medical store, UP FSDA pharmacy website, medical store website Lucknow, hospital pharmacy website, pharmacy QR code website, medical store website Kanpur, medical store website Noida, chemist website Uttar Pradesh",
    "h1": "Pharmacy Website for UP Medical Stores and Hospital Pharmacies",
    "label": "UP pharmacy website",
    "intro": "Uttar Pradesh's FSDA has asked every retail pharmacy to run a public website with its licence, pharmacist and weekly stock, and to show a QR code at the counter. We set it up for you, with a simple weekly stock upload from Excel or your billing software. Our team is in Lucknow.",
    "service": "Pharmacy website for UP medical stores",
    "sections": [
        {"h2": "Quick answers", "qa": qa(
            ("Does my medical store need a website in UP?", "Yes. The UP FSDA order dated 1 October 2026, in force from 1 November 2026, asks every retail pharmacy, including hospital pharmacies, to keep a public website. Read our [guide to the FSDA pharmacy website rule](/guides/up-fsda-pharmacy-website-rule)."),
            ("What does it cost?", "Medical store website from ₹4,999 + GST, renewal ₹2,999 a year. Hospital pharmacy website, with the PTR/PTC price list, from ₹14,999 + GST, renewal ₹7,999 a year. You get a fixed quote before we start."),
            ("How fast can it be ready?", "Usually within 2 to 3 working days of getting your licence copy, pharmacist details and photo, and stock list."),
            ("How do I update stock every week?", "Upload your stock as an Excel file, or the export from your billing software. No technical work needed."),
        )},
        {"h2": "What your pharmacy website includes", "bullets": [
            "Licence number, licence holder and shop address, as on your licence",
            "Pharmacist's name, registration number and photo",
            "Medicine stock page with the date of the last update",
            "Weekly stock upload from Excel or your billing software",
            "PTR/PTC price list for hospital pharmacies",
            "A QR code poster for your counter that opens the website",
            "Mobile-friendly, fast pages in English and Hindi",
            "Hosting and support for the first year"]},
        {"h2": "Who it's for", "bullets": [
            "Medical stores: licence, pharmacist, weekly stock and counter QR code",
            "Hospital pharmacies: everything above, plus the PTR/PTC price list the order asks for",
            "Chemist associations and distributors: bulk set-up for many stores, with one simple upload process"]},
        {"h2": "How it works", "steps": [
            {"title": "WhatsApp us", "text": f"Message {WA} or fill in the form below. We show you a live demo."},
            {"title": "Send your details", "text": "Licence copy, pharmacist details and photo, and your current stock list."},
            {"title": "We build and check it", "text": "Your site goes live and you check every detail against your licence."},
            {"title": "QR code at the counter", "text": "We send a print-ready QR poster for your counter."},
            {"title": "Weekly stock updates", "text": "Upload the new stock file each week; the page shows the update date."}]},
        {"h2": "Please note", "paras": [
            "This website helps you meet the order's website requirements. It isn't an FSDA approval or certificate; your drug inspector decides whether your pharmacy complies. We recommend keeping a copy of the order from your local drug inspector's office."]},
        {"h2": "उत्तर प्रदेश के मेडिकल स्टोर के लिए वेबसाइट", "paras": [
            "FSDA के 1 अक्टूबर 2026 के आदेश के अनुसार उत्तर प्रदेश की हर रिटेल फार्मेसी को अपनी वेबसाइट पर लाइसेंस, फार्मासिस्ट का नाम, रजिस्ट्रेशन नंबर और फोटो, और हर हफ्ते अपडेट होने वाला स्टॉक दिखाना है। काउंटर पर वेबसाइट का पता और QR कोड भी लगाना है। अस्पताल की फार्मेसी को PTR/PTC प्राइस लिस्ट भी दिखानी है।",
            f"GrowWWW आपकी वेबसाइट 2–3 दिन में तैयार करता है। मेडिकल स्टोर के लिए ₹4,999 + GST से। डेमो के लिए WhatsApp करें: {WA}।"]},
    ],
    "faqs": qa(
        ("Do you work outside Lucknow?", "Yes. We set up pharmacy websites across Uttar Pradesh, including Lucknow, Kanpur, Noida, Ghaziabad, Prayagraj, Varanasi, Agra and Meerut, over WhatsApp and phone."),
        ("Can I use my own domain name?", "Yes. We can set the site up on your own domain, or arrange one for you; it's shown in your quote."),
        ("Is this FSDA approved?", "No website is \"FSDA approved\": the order sets what the website must show, and the drug inspector checks compliance. We build it to show everything the order lists."),
        ("Do separate medical stores need to publish prices online?", "The order's website price list (PTR/PTC) is for hospital pharmacies and pharmacies serving a hospital's admitted patients. All pharmacies must still display the manufacturer's price list in the shop."),
    ),
    "related": [GUIDE, "/services/web-design", "/web-design-company-lucknow"],
    "published": TODAY, "updated": TODAY,
}

pages[GUIDE] = {
    "topic": "guide", "serviceBase": "/services/web-design", "priority": 0.8,
    "formService": "Website design & development",
    "title": "UP FSDA Pharmacy Website Rule 2026: What Medical Stores Must Put Online | GrowWWW",
    "description": "The UP FSDA order of 1 October 2026 explained: what every medical store and hospital pharmacy must show on its website, the counter QR code, weekly stock, and enforcement so far.",
    "keywords": "UP FSDA pharmacy website rule, FSDA order medical store website, UP pharmacy website order 2026, FSDA website requirement pharmacy, medical store QR code UP, hospital pharmacy price list PTR PTC, FSDA Lucknow pharmacy licence suspended",
    "h1": "UP FSDA Pharmacy Website Rule: What Medical Stores Must Put Online",
    "label": "UP FSDA pharmacy website rule",
    "intro": "Uttar Pradesh's Food Safety and Drug Administration (FSDA) has told every retail pharmacy in the state to keep a public website. Here is what the order asks for, who it covers, what has happened since, and how to comply.",
    "sections": [
        {"h2": "The order in short", "bullets": [
            "Issued by the UP FSDA on 1 October 2026; in force from 1 November 2026",
            "Covers every retail pharmacy in Uttar Pradesh: separate medical stores and hospital pharmacies",
            "Each pharmacy must keep its own public website and update it regularly",
            "The website address must be shown at the counter, with access by QR code, app or similar",
            "Issued under the Drugs and Cosmetics Act 1940 and the Drug Price Control Order 2013"]},
        {"h2": "What the website must show", "qa": qa(
            ("Licence details", "Licence number, licence holder's name and the pharmacy's address, as on the drug licence."),
            ("Pharmacist details", "The registered pharmacist's name, registration number and photo."),
            ("Stock", "The medicines in stock, updated every week."),
            ("Price list (hospital pharmacies)", "Pharmacies inside a hospital, or serving its admitted patients, must also publish a price list with manufacturer, brand, generic name, PTR (price to retailer) and PTC (price to consumer)."),
        )},
        {"h2": "Medical store or hospital pharmacy: what's different", "paras": [
            "Both need the website, licence details, pharmacist details, weekly stock and the counter QR code. Only hospital pharmacies, and stores that supply a hospital's admitted patients, must publish the PTR/PTC price list online. The order says the reason is that hospital pharmacies were buying medicines far below MRP while patients didn't get the benefit.",
            "All pharmacies must still display the manufacturer's price list in the shop, as existing rules require."]},
        {"h2": "Enforcement so far", "bullets": [
            "Lucknow, 27 November 2026: action against 13 hospital pharmacies, with 9 licences suspended",
            "Amroha, early December 2026: 34 private hospital medical stores received notices with a week to reply",
            "Across UP: 495 hospital pharmacies were inspected in 68 districts during the drive",
            "We found no confirmed case of a separate medical store, unconnected to a hospital, losing its licence over the website"]},
        {"h2": "How to comply: a 5-point checklist", "steps": [
            {"title": "Gather your documents", "text": "Drug licence copy, pharmacist's registration and a clear photo, and your current stock list."},
            {"title": "Publish the website", "text": "Show the details exactly as on your licence. Use a web address that won't change, because it goes on your QR code."},
            {"title": "Put the QR code at the counter", "text": "Print it where customers can see and scan it, with the website address written below."},
            {"title": "Update stock weekly", "text": "Fix a day each week, and show the date of the last update on the stock page."},
            {"title": "Keep the order handy", "text": "Get a copy of the order from your local drug inspector's office, so you can answer any notice quickly."}]},
        {"h2": "Need the website done for you?", "paras": [
            "GrowWWW sets up pharmacy websites for UP medical stores from ₹4,999 + GST, and for hospital pharmacies with the price list from ₹14,999 + GST, usually within 2 to 3 working days. See [pharmacy websites for UP medical stores](/pharmacy-website-up-fsda) or WhatsApp us for a demo."]},
    ],
    "faqs": qa(
        ("Is the order still in force?", "Yes. We found no report of it being withdrawn or put on hold as of 29 December 2026."),
        ("Does it cover diagnostic labs?", "No. This order is for pharmacies. Labs fall under separate instructions."),
        ("Is a Facebook or Google Business page enough?", "The order asks for the pharmacy's own public website. A social media page or map listing doesn't show the licence, pharmacist and weekly stock in one place, so it's safer to have a proper website."),
        ("Is this legal advice?", "No. This guide summarises the order and news reports. Check the exact requirements with your local drug inspector."),
    ),
    "related": [SERVICE, "/services/web-design", "/web-design-company-lucknow"],
    "published": TODAY, "updated": TODAY,
}

# Link from web design service and Lucknow web design page.
for page in ["/services/web-design", "/web-design-company-lucknow"]:
    if page in pages:
        r = pages[page].setdefault("related", [])
        for u in [SERVICE, GUIDE]:
            if u not in r:
                r.append(u)

json.dump(d, open(P, "w"), ensure_ascii=False, indent=2)
print("pharmacy pages ok", "/web-design-company-lucknow" in pages)
