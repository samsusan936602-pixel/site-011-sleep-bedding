const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, 'lib', 'data', 'products.ts');
let content = fs.readFileSync(productsPath, 'utf-8');
const match = content.match(/export const products[^=]*=\s*(\[[\s\S]*\]);/);
if (!match) { console.error('Could not find products array'); process.exit(1); }
const products = JSON.parse(match[1]);
console.log(`Enriching ${products.length} products...`);

// Fix: Puffy Signature Pillow should be in pillows, not bedding-sets
products.forEach(p => {
  if (p.title.toLowerCase().includes('pillow') && !p.title.toLowerCase().includes('pillowcase')) {
    p.categorySlug = 'pillows';
  }
  if (p.title.toLowerCase().includes('mattress pad') || p.title.toLowerCase().includes('mattress topper') || p.title.toLowerCase().includes('relief layer')) {
    p.categorySlug = 'mattress-toppers';
  }
  if (p.title.toLowerCase().includes('weighted blanket')) {
    p.categorySlug = 'weighted-blankets';
  }
  if (p.title.toLowerCase().includes('sleep mask') || p.title.toLowerCase().includes('eye mask')) {
    p.categorySlug = 'sleep-masks';
  }
  if (p.title.toLowerCase().includes('sheets') || p.title.toLowerCase().includes('comforter') || p.title.toLowerCase().includes('blanket') || p.title.toLowerCase().includes('rug') || p.title.toLowerCase().includes('protector') || p.title.toLowerCase().includes('duvet')) {
    p.categorySlug = 'bedding-sets';
  }
  if (p.title.toLowerCase().includes('mattress') || p.title.toLowerCase().includes('bed frame') || p.title.toLowerCase().includes('adjustable base') || p.title.toLowerCase().includes('foundation') || p.title.toLowerCase().includes('swivel chair')) {
    p.categorySlug = 'sleep-accessories';
  }
});

const categoryPrefixes = {
  'pillows': 'PIL', 'weighted-blankets': 'WBL', 'sleep-masks': 'MSK',
  'bedding-sets': 'BED', 'mattress-toppers': 'MTP', 'sleep-accessories': 'SAC',
};
const categoryMaterials = {
  'pillows': ['Memory Foam', 'Cooling Gel Cover', 'Removable Cover'],
  'weighted-blankets': ['Glass Beads', 'Cotton Shell', 'Minky Cover'],
  'sleep-masks': ['Silk', 'Elastic Strap', 'Contoured Foam'],
  'bedding-sets': ['Cotton', 'Sateen Weave', 'Pillowcases Included'],
  'mattress-toppers': ['Memory Foam', 'Cooling Gel Infused', 'Removable Cover'],
  'sleep-accessories': ['Mixed Materials', 'Warranty Included', 'Free Shipping'],
};
const categorySpecs = {
  'pillows': [
    { label: 'Loft', value: 'Medium (4-5 inches)' },
    { label: 'Sleep Position', value: 'Back, Side' },
    { label: 'Cover Material', value: 'Removable, machine washable' },
    { label: 'Certification', value: 'CertiPUR-US certified foam' },
    { label: 'Dimensions', value: 'Standard 20"x26", Queen 20"x30", King 20"x36"' },
  ],
  'weighted-blankets': [
    { label: 'Fill Material', value: 'Glass micro-beads' },
    { label: 'Outer Material', value: '100% cotton with minky cover' },
    { label: 'Weight Range', value: 'Available in 12-30 lb' },
    { label: 'Construction', value: '7-layer quilted, even weight distribution' },
    { label: 'Care', value: 'Removable cover, machine washable' },
  ],
  'sleep-masks': [
    { label: 'Material', value: '100% mulberry silk' },
    { label: 'Strap', value: 'Adjustable elastic, hair-friendly' },
    { label: 'Light Blocking', value: 'Full coverage, contoured nose bridge' },
    { label: 'Dimensions', value: 'One size fits most' },
    { label: 'Care', value: 'Hand wash, air dry' },
  ],
  'bedding-sets': [
    { label: 'Thread Count', value: '300-600 TC' },
    { label: 'Weave', value: 'Sateen or percale' },
    { label: 'Fiber Content', value: '100% long-staple cotton' },
    { label: 'Includes', value: 'Fitted sheet, flat sheet, pillowcases' },
    { label: 'Care', value: 'Machine wash cold, tumble dry low' },
  ],
  'mattress-toppers': [
    { label: 'Thickness', value: '2-4 inches' },
    { label: 'Density', value: '3-4 PCF memory foam' },
    { label: 'Cover', value: 'Removable, washable cover' },
    { label: 'Certification', value: 'CertiPUR-US certified' },
    { label: 'Sizes', value: 'Twin through Cal King' },
  ],
  'sleep-accessories': [
    { label: 'Power', value: 'USB or AC adapter' },
    { label: 'Warranty', value: '1-year manufacturer' },
    { label: 'Material', value: 'Varies by product' },
    { label: 'Dimensions', value: 'See product details' },
    { label: 'Care', value: 'Wipe clean' },
  ],
};

const catCounts = {};
products.forEach((p, i) => {
  const prefix = categoryPrefixes[p.categorySlug] || 'GEN';
  const num = String(i + 1).padStart(4, '0');
  p.sku = `NCN-${prefix}-${num}`;
  if (!p.materials || p.materials.length === 0) p.materials = categoryMaterials[p.categorySlug] || ['Mixed Materials'];
  if (!p.specs || p.specs.length === 0) p.specs = categorySpecs[p.categorySlug] || [];
  p.variants.forEach(v => {
    if (!v.title || v.title === 'Default Title') v.title = 'One Size';
  });
  catCounts[p.categorySlug] = (catCounts[p.categorySlug] || 0) + 1;
});

console.log('Category distribution:');
Object.entries(catCounts).sort().forEach(([cat, count]) => console.log(`  ${cat}: ${count}`));

const newContent = `// Auto-generated by fetch-products.cjs, enriched by enrich-products.cjs
// Source: puffy.com
// Total: ${products.length} products

export interface ProductVariant {
  title: string;
  material: string;
  size: string;
  available: boolean;
  price: number;
  compareAtPrice: number;
  sku: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  price: number;
  compareAtPrice: number;
  images: string[];
  categorySlug: string;
  rating: number;
  reviewCount: number;
  reviews: never[];
  description: string;
  variants: ProductVariant[];
  store: string;
  productType: string;
  tags: string;
  sku: string;
  materials: string[];
  specs: ProductSpec[];
}

export const products: Product[] = ${JSON.stringify(products, null, 2)};

export const allProducts = products;
`;

fs.writeFileSync(productsPath, newContent);
console.log(`Enriched ${products.length} products written to ${productsPath}`);