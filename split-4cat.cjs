const fs = require('fs');
const path = require('path');

const content = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf-8');
const match = content.match(/products[^=]*=\s*(\[[\s\S]*\]);/);
const products = JSON.parse(match[1]);
console.log(`Input: ${products.length} products`);

// Reclassify into 4 categories
products.forEach(p => {
  const t = p.title.toLowerCase();

  // Category 1: Mattresses & Frames — Puffy mattresses, smart bed sets, bed frames, adjustable bases
  if (t.includes('smart bed set') || t.includes('mattress') && !t.includes('topper') && !t.includes('pad') && !t.includes('protector')) {
    p.categorySlug = 'mattresses-frames';
    return;
  }
  if (t.includes('bed frame') || t.includes('adjustable base') || t.includes('swivel chair') || t.includes('capri') || t.includes('milan') || t.includes('dusk') || t.includes('zen') || t.includes('serenity')) {
    p.categorySlug = 'mattresses-frames';
    return;
  }

  // Category 2: Pillows & Sleep Accessories — pillows, mattress pads, toppers, sleep masks, protectors
  if (t.includes('pillow') && !t.includes('pillowcase') || t.includes('sleep mask') || t.includes('eye mask') ||
      t.includes('mattress pad') || t.includes('mattress topper') || t.includes('deluxe topper') || t.includes('relief layer') ||
      t.includes('mattress protector') || t.includes('body pillow')) {
    p.categorySlug = 'pillows-accessories';
    return;
  }

  // Category 3: Weighted Blankets
  if (t.includes('weighted blanket') || t.includes('gravity blanket') || t.includes('weighted comforter') || t.includes('knitted weighted')) {
    p.categorySlug = 'weighted-blankets';
    return;
  }

  // Category 4: Bedding & Throws — sheets, duvet covers, comforters, throws, blankets, rugs, pillowcases
  if (t.includes('sheet') || t.includes('duvet') || t.includes('comforter') || t.includes('quilt') || t.includes('bedding') ||
      t.includes('pillowcase') || t.includes('coverlet') || t.includes('throw') || t.includes('faux rabbit') ||
      t.includes('chunky') || t.includes('chenille') || t.includes('minky') || t.includes('blanket') || t.includes('rug') ||
      t.includes('duvet cover')) {
    p.categorySlug = 'bedding-throws';
    return;
  }

  // Default: put into pillows-accessories
  p.categorySlug = 'pillows-accessories';
});

// Count before cap
const preCap = {};
products.forEach(p => { preCap[p.categorySlug] = (preCap[p.categorySlug] || 0) + 1; });
console.log('Pre-cap distribution:');
Object.entries(preCap).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));

// Cap at 30 per category
const capped = [];
const capCounts = {};
for (const p of products) {
  if ((capCounts[p.categorySlug] || 0) >= 30) continue;
  capCounts[p.categorySlug] = (capCounts[p.categorySlug] || 0) + 1;
  capped.push(p);
}

// Check if any category < 20
Object.entries(capCounts).sort().forEach(([k, v]) => {
  if (v < 20) console.log(`WARNING: ${k} has only ${v} products (< 20)`);
});

// Enrich
const catPfx = { 'weighted-blankets':'WBL','bedding-throws':'BED','mattresses-frames':'MFR','pillows-accessories':'PIL' };
const catMat = {
  'weighted-blankets':['Glass Beads','Cotton Shell','Minky Cover'],
  'bedding-throws':['Cotton','Sateen Weave','Pillowcases Included'],
  'mattresses-frames':['Memory Foam','Hybrid Construction','Warranty Included'],
  'pillows-accessories':['Memory Foam','Cooling Gel','Removable Cover'],
};
const catSpec = {
  'weighted-blankets':[
    {label:'Fill Material',value:'Glass micro-beads'},
    {label:'Outer Material',value:'100% cotton with minky cover'},
    {label:'Weight Range',value:'Available in 12-50 lb'},
    {label:'Construction',value:'7-layer quilted, even weight distribution'},
    {label:'Care',value:'Removable cover, machine washable'}
  ],
  'bedding-throws':[
    {label:'Thread Count',value:'300-600 TC'},
    {label:'Weave',value:'Sateen or percale'},
    {label:'Fiber Content',value:'100% long-staple cotton'},
    {label:'Includes',value:'Fitted sheet, flat sheet, pillowcases'},
    {label:'Care',value:'Machine wash cold, tumble dry low'}
  ],
  'mattresses-frames':[
    {label:'Construction',value:'Memory foam or hybrid'},
    {label:'Height',value:'12-16 inches'},
    {label:'Certification',value:'CertiPUR-US certified foam'},
    {label:'Warranty',value:'Lifetime manufacturer warranty'},
    {label:'Sizes',value:'Twin through Cal King'}
  ],
  'pillows-accessories':[
    {label:'Loft',value:'Medium (4-5 inches)'},
    {label:'Sleep Position',value:'Back, Side'},
    {label:'Cover Material',value:'Removable, machine washable'},
    {label:'Certification',value:'CertiPUR-US certified foam'},
    {label:'Dimensions',value:'Standard 20x26, Queen 20x30, King 20x36'}
  ],
};

capped.forEach((p, i) => {
  p.sku = `NCN-${catPfx[p.categorySlug] || 'GEN'}-${String(i + 1).padStart(4, '0')}`;
  p.materials = catMat[p.categorySlug] || ['Mixed Materials'];
  p.specs = catSpec[p.categorySlug] || [];
  p.variants.forEach(v => { if (!v.title || v.title === 'Default Title') v.title = 'One Size'; });
  if (!p.description || p.description.length < 100) {
    p.description = `${p.title} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`;
  }
});

// Final distribution
const finalCats = {};
capped.forEach(p => { finalCats[p.categorySlug] = (finalCats[p.categorySlug] || 0) + 1; });
console.log('\nFinal distribution:');
Object.entries(finalCats).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));
console.log(`Total: ${capped.length}`);

// Verify images
const imgCheck = {};
capped.forEach(p => p.images.forEach(i => { if (!imgCheck[i]) imgCheck[i] = []; imgCheck[i].push(p.id); }));
const dups = Object.entries(imgCheck).filter(([k, v]) => v.length > 1);
console.log(`Duplicate images: ${dups.length}`);

// Sample
console.log('\n=== SAMPLE (5 per category) ===');
Object.keys(finalCats).sort().forEach(cat => {
  console.log(`\n--- ${cat} (${finalCats[cat]}) ---`);
  capped.filter(p => p.categorySlug === cat).slice(0, 5).forEach(p => {
    console.log(`  ${p.title.substring(0,55)} | $${p.price} | ${p.images[0]?.substring(0, 65)}`);
  });
});

const ts = `// Auto-generated by split-4cat.cjs
// Sources: puffy.com (Shopify), ynmhome.com (Shopify)
// 4 categories: Weighted Blankets / Bedding & Throws / Mattresses & Frames / Pillows & Accessories
// Total: ${capped.length} products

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
  sku: string;
  materials: string[];
  specs: ProductSpec[];
}

export const products: Product[] = ${JSON.stringify(capped, null, 2)};

export const allProducts = products;
`;

fs.writeFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), ts);
console.log(`\nWritten ${capped.length} products`);
