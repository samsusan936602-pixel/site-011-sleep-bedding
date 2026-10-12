export const siteConfig = {
  name: "JANI ZORVEX",
  tagline: "Sleep & Bedding Accessories",
  description: "Pillows, weighted blankets, sleep masks, bedding sets, mattress toppers, and sleep accessories. Materials and specs listed on every product page.",
  url: "https://janizorvex.com",
  email: "support@janizorvex.com",
  
  address: { street: "2187 E 2700 S", city: "Salt Lake City", state: "UT", zip: "84109", country: "United States" },
  shipping: { freeThreshold: 75, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "JANI ZORVEX INC", state: "Utah", governingLaw: "State of Utah, United States of America" },
  returnsWindowDays: 7,
};

export const categories = [
  { id: "weighted-blankets", slug: "weighted-blankets", name: "Weighted Blankets", description: "Gravity blankets in 5-50 lb ranges with glass bead fill — cotton, bamboo, minky, and knitted options" },
  { id: "bedding-sheets", slug: "bedding-sheets", name: "Bedding & Sheets", description: "Sheet sets, duvet covers, comforters, pillowcases, and protectors — thread counts and fiber content listed" },
  { id: "mattresses-frames", slug: "mattresses-frames", name: "Mattresses & Frames", description: "Memory foam and hybrid mattresses, smart bed sets, adjustable bases, and bed frames — CertiPUR-US certified" },
  { id: "throws-accessories", slug: "throws-accessories", name: "Throws & Accessories", description: "Decorative throws, pillows, sleep masks, mattress pads, toppers, and weighted wraps — materials and specs listed" },
];

export const navLinks = [
  { label: "Blankets", href: "/shop?cat=weighted-blankets", mega: false },
  { label: "Bedding", href: "/shop?cat=bedding-sheets", mega: false },
  { label: "Mattresses", href: "/shop?cat=mattresses-frames", mega: false },
  { label: "Throws", href: "/shop?cat=throws-accessories", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];
