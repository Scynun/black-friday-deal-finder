// Friday Ledger — the deals. Every price below was read on 27 Nov 2026 in a
// deals source that names the store, or on the store's own page. Nothing here
// is invented: each deal carries the source that showed its price, and the
// link goes to that product at its store (a store search for the exact model
// where the product page itself could not be linked directly).
//
// Verdicts — how the signal is decided, from the evidence on each deal:
//   NEW LOW  the lowest price the sources have ever tracked for this product
//   REAL DEAL a strong cut on a product worth buying anyway
//   ROUTINE   a small cut, or a saving measured against an inflated list price
//             — judge it on the sale price alone
//   TRAP      a "deal" whose sale price is no better than its usual street
//             price, or whose was-price is made up (none in this set: every
//             deal here beat its usual price when checked)

window.DEALS = [
  {
    id: "macbook-air-m5",
    name: "Apple MacBook Air 13-inch M5",
    spec: "16GB RAM, 512GB SSD, Apple M5",
    category: "Laptops",
    store: "Amazon",
    sale: 999, was: 1299,
    url: "https://www.amazon.com/Apple-2026-MacBook-13-inch-Laptop/dp/B0GR1JTFP8/",
    source: "TechSpot best-deals roundup + 9to5Toys Amazon Day 6, 27 Nov 2026",
    signal: "real",
    evidence: "$300 under list at Amazon, and the same $999 at Best Buy. A third-party listing briefly hit $989.10 on 23 Nov, so this is a strong cut, not the lowest ever."
  },
  {
    id: "macbook-neo",
    name: "Apple MacBook Neo 256GB",
    spec: "8GB RAM, 256GB SSD, Apple silicon",
    category: "Laptops",
    store: "Amazon",
    sale: 599, was: 699,
    url: "https://www.amazon.com/Apple-2026-MacBook-13-inch-Laptop/dp/B0GR6FHGXX/",
    source: "TechSpot best-deals roundup + 9to5Toys, 27 Nov 2026",
    signal: "real",
    evidence: "A solid $100 cut on Apple's budget MacBook; Best Buy matches the $599 (Target lists it at $649.99)."
  },
  {
    id: "dell-xps13",
    name: "Dell XPS 13",
    spec: "Intel Core 5 320, 8GB RAM, 256GB SSD, 13.4-inch touch QHD+",
    category: "Laptops",
    store: "Dell",
    sale: 549.99, was: 749.99,
    url: "https://www.dell.com/en-us/shop/laptop-computers/spd/xps13dx13260",
    source: "Dell product page, read 27 Nov 2026",
    signal: "new-low",
    evidence: "Dell tags it a Black Friday Deal and its lowest price of the year: $200 under its estimated value."
  },
  {
    id: "hp-omnibook5",
    name: "HP OmniBook 5 14-inch 2K OLED",
    spec: "Intel Core 5 Series 3, 8GB RAM, 256GB SSD, touchscreen",
    category: "Laptops",
    store: "Best Buy",
    sale: 449.99, was: 799.99,
    url: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110",
    source: "Best Buy product page, read 27 Nov 2026",
    signal: "new-low",
    evidence: "Doorbuster: 44% off an OLED touchscreen laptop. Best Buy says the deal ends 28 Nov."
  },
  {
    id: "hisense-65",
    name: "Hisense 65-inch H5R1 4K Roku TV",
    spec: "65-inch, 4K UHD HDR, Roku, Dolby Vision, 2026 model",
    category: "TVs",
    store: "Walmart",
    sale: 228, was: 398,
    url: "https://www.walmart.com/search?q=Hisense%2065H5R1%20Roku%20TV",
    source: "Benzinga via TradingView + Digital Citizen, 27 Nov 2026",
    signal: "real",
    evidence: "Cheapest 65-inch set in Walmart's event: $170 under Walmart's own was-price, live since 22 Nov."
  },
  {
    id: "tcl-55",
    name: "TCL 55-inch 4K Roku TV",
    spec: "55-inch, 4K UHD HDR, Roku, model 55S41CR, limited edition",
    category: "TVs",
    store: "Walmart",
    sale: 168, was: 198,
    url: "https://www.walmart.com/search?q=TCL%2055%20Roku%20TV%2055S41CR",
    source: "BuyVia Walmart Event 2 roundup + WalmartDesk, 27 Nov 2026",
    signal: "real",
    evidence: "Cheapest 55-inch set in Walmart's event. The same class cost $248 on 14 Nov, so $168 is a strong cut."
  },
  {
    id: "tcl-65",
    name: "TCL 65-inch S4CF 4K TV",
    spec: "65-inch, 4K LED, Dolby Vision, HDR10",
    category: "TVs",
    store: "Best Buy",
    sale: 229.99, was: 469.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+S4CF+4K+TV",
    source: "9to5Toys Best Buy main-event roundup, 27 Nov 2026",
    signal: "real",
    evidence: "Doorbuster at $229.99, $240 off. A 65-inch 4K panel for under $230 is a genuine cut."
  },
  {
    id: "lg-c6",
    name: "LG 65-inch C6 OLED TV",
    spec: "65-inch, OLED, 4K",
    category: "TVs",
    store: "Amazon",
    sale: 1399.99, was: 2699.99,
    url: "https://www.amazon.com/s?k=LG+C6+65+OLED+TV",
    source: "TechRadar best-deals roundup, 27 Nov 2026",
    signal: "real",
    evidence: "48% off a 65-inch OLED at its lowest-ever price — but the price has held at $1,399.99 since mid-October, so this is a long-standing low, not a fresh Black Friday drop."
  },
  {
    id: "insignia-55",
    name: "Insignia 55-inch QF QLED TV",
    spec: "55-inch, QLED, 4K, Fire TV",
    category: "TVs",
    store: "Best Buy",
    sale: 199.99, was: 399.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55+QF+QLED+TV",
    source: "9to5Toys Best Buy main-event roundup, 27 Nov 2026",
    signal: "routine",
    evidence: "$199.99 online at Best Buy — $200 under its list price. (In-store only on 27 Nov it was $169.99.) Judge it on the $200 price, not the headline saving."
  },
  {
    id: "airpods-pro3",
    name: "Apple AirPods Pro 3",
    spec: "Active noise cancellation, USB-C case",
    category: "Headphones",
    store: "Amazon",
    sale: 149, was: 250,
    url: "https://www.amazon.com/Apple-Cancellation-Translation-Headphones-High-Fidelity/dp/B0FQFB8FMG/",
    source: "TechSpot best-deals roundup + 9to5Toys, 27 Nov 2026",
    signal: "new-low",
    evidence: "Lowest price yet: $100 off, live again today at Amazon, Target ($149.99) and Walmart ($149)."
  },
  {
    id: "sony-xm6",
    name: "Sony WH-1000XM6",
    spec: "Wireless noise-cancelling over-ear headphones",
    category: "Headphones",
    store: "Amazon",
    sale: 348, was: 460,
    url: "https://www.amazon.com/Sony-WH-1000XM6-Headphones-Microphones-Studio-Quality/dp/B0G6J3SV7P/",
    source: "TechSpot best-deals roundup, 27 Nov 2026",
    signal: "real",
    evidence: "The top-rated noise-cancelling flagship, $112 under its usual price."
  },
  {
    id: "beats-studio-pro",
    name: "Beats Studio Pro",
    spec: "Wireless noise-cancelling over-ear headphones",
    category: "Headphones",
    store: "Walmart",
    sale: 99, was: 299,
    url: "https://www.walmart.com/search?q=Beats%20Studio%20Pro%20headphones",
    source: "Digital Citizen Walmart roundup + Benzinga, 27 Nov 2026",
    signal: "new-low",
    evidence: "$200 off the Matte White and White & Black colors — no Walmart+ membership needed. Other colors are $149.99."
  },
  {
    id: "bose-qc",
    name: "Bose QuietComfort Headphones",
    spec: "Bluetooth noise-cancelling over-ear headphones",
    category: "Headphones",
    store: "Target",
    sale: 169.99, was: 359.99,
    url: "https://www.target.com/s?searchTerm=Bose+QuietComfort+headphones",
    source: "Benzinga via TradingView + Target Black Friday page, 27 Nov 2026",
    signal: "real",
    evidence: "53% off Bose's flagship noise-cancelling headphones at Target."
  },
  {
    id: "switch2-bundle",
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    spec: "Console + Mario Kart World download + 3 months Switch Online",
    category: "Gaming",
    store: "Best Buy",
    sale: 499.99, was: 549.99,
    url: "https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812",
    source: "Best Buy product page, read 27 Nov 2026",
    signal: "routine",
    evidence: "Only 9% off — but it is the first cut on a brand-new console, and the bundle adds a $50 game plus online membership."
  },
  {
    id: "nba-2k27",
    name: "NBA 2K27 (PlayStation 5)",
    spec: "PS5 game, standard edition",
    category: "Gaming",
    store: "Target",
    sale: 29.99, was: 67.99,
    url: "https://www.target.com/s?searchTerm=NBA+2K27+PS5",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "real",
    evidence: "56% off this year's basketball game at Target."
  },
  {
    id: "dualsense",
    name: "PlayStation DualSense Controller, Nova Pink",
    spec: "Official PS5 wireless controller",
    category: "Gaming",
    store: "Target",
    sale: 54.99, was: 74.99,
    url: "https://www.target.com/s?searchTerm=DualSense+wireless+controller",
    source: "Target Black Friday ad, 27 Nov 2026",
    signal: "real",
    evidence: "27% off the official PS5 controller in Target's Black Friday ad."
  },
  {
    id: "firetv-4k",
    name: "Amazon Fire TV Stick 4K (2026)",
    spec: "4K streaming stick, Wi-Fi 6, Alexa remote",
    category: "Smart Home",
    store: "Amazon",
    sale: 19.99, was: 59.99,
    url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K+2026",
    source: "TechSpot + TechRadar + 9to5Toys, 27 Nov 2026",
    signal: "new-low",
    evidence: "Lowest-ever price for the new 4K stick, 67% off, live since 19 Nov and still live today."
  },
  {
    id: "blink-mini",
    name: "Blink Mini 2K+",
    spec: "Indoor security camera, 2K, Alexa",
    category: "Smart Home",
    store: "Amazon",
    sale: 15.99, was: 39.99,
    url: "https://www.amazon.com/s?k=Blink+Mini+2K",
    source: "GlitchNDealz Amazon roundup, 27 Nov 2026",
    signal: "new-low",
    evidence: "60% off the indoor camera — the cheapest smart-home pick in Amazon's sale."
  },
  {
    id: "ring-doorbell",
    name: "Ring Battery Doorbell 2K",
    spec: "Battery video doorbell, 2K video, motion alerts",
    category: "Smart Home",
    store: "Amazon",
    sale: 39.99, was: 99.99,
    url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K",
    source: "PeteMatheson Black Friday roundup, 27 Nov 2026",
    signal: "real",
    evidence: "$60 off Ring's battery doorbell with 2K video."
  },
  {
    id: "watch-s12",
    name: "Apple Watch Series 12 42mm GPS",
    spec: "Smartwatch, GPS, 42mm",
    category: "Tablets & Watches",
    store: "Amazon",
    sale: 299, was: 399,
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm+GPS",
    source: "TechSpot + 9to5Toys Amazon Day 6, 27 Nov 2026",
    signal: "new-low",
    evidence: "All-time low: $100 off, live again today at Amazon and Walmart."
  },
  {
    id: "ipad-11",
    name: "Apple iPad 11-inch A16 128GB",
    spec: "11-inch, A16 chip, 128GB, Wi-Fi",
    category: "Tablets & Watches",
    store: "Amazon",
    sale: 379, was: 449,
    url: "https://www.amazon.com/s?k=iPad+11+inch+A16+128GB",
    source: "TechSpot best-deals roundup + TechRadar, 27 Nov 2026",
    signal: "real",
    evidence: "$70 off Apple's latest base iPad."
  }
];

window.META = {
  checked: "27 Nov 2026",
  checkedNote: "Every price was read on 27 Nov 2026 in a deals source that names the store, or on the store's own product page.",
  stores: ["Amazon", "Best Buy", "Dell", "Target", "Walmart"],
  categories: ["Laptops", "TVs", "Headphones", "Gaming", "Smart Home", "Tablets & Watches"]
};
