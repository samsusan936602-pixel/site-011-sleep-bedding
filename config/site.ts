export const siteConfig = {
  name: "Nocturne",
  tagline: "Sleep & Bedding Accessories",
  description: "Pillows, weighted blankets, sleep masks, bedding sets, mattress toppers, and sleep accessories. Materials and specs listed on every product page.",
  url: "https://nocturne.shop",
  email: "support@nocturne.shop",
  phone: "+1-800-555-0311",
  address: { street: "500 Madison Ave, Suite 19", city: "New York", state: "NY", zip: "10022", country: "United States" },
  shipping: { freeThreshold: 75, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "Nocturne", state: "New York", governingLaw: "State of New York, United States of America" },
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
