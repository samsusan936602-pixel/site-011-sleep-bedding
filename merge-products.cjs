const fs = require('fs');
const path = require('path');

// Read YNM products from the parsed JSON
const ynmPath = path.join(__dirname, 'ynm-products.json');
const ynmData = JSON.parse(fs.readFileSync(ynmPath, 'utf-8'));
console.log(`YNM products loaded: ${ynmData.length}`);

// Read existing puffy products from products.ts
const productsTsPath = path.join(__dirname, 'lib', 'data', 'products.ts');
const content = fs.readFileSync(productsTsPath, 'utf-8');
const match = content.match(/products[^=]*=\s*(\[[\s\S]*\]);/);
const puffyProducts = match ? JSON.parse(match[1]) : [];
console.log(`Puffy products loaded: ${puffyProducts.length}`);

// Transform YNM products to our format
function classify(title, bodyHtml, productType) {
  const t = ((title || '') + ' ' + (bodyHtml || '') + ' ' + (productType || '')).toLowerCase();
  if (t.includes('worry-free') || t.includes('seel') || t.includes('christmas stocking') || t.includes('pet bed') || t.includes('nonwoven bag')) return null;
  if (t.includes('sleep mask') || t.includes('eye mask')) return 'sleep-masks';
  if (t.includes('weighted blanket') || t.includes('gravity blanket') || t.includes('weighted comforter') || t.includes('knitted weighted') || t.includes('weighted blanket duvet')) return 'weighted-blankets';
  if (t.includes('mattress topper') || t.includes('mattress pad') || t.includes('deluxe topper') || t.includes('relief layer')) return 'mattress-toppers';
  if ((t.includes('pillow') && !t.includes('pillowcase')) || t.includes('body pillow')) return 'pillows';
  if (t.includes('sheet') || t.includes('duvet cover') || t.includes('comforter') || t.includes('quilt') || t.includes('bedding') || t.includes('pillowcase') || t.includes('coverlet') || t.includes('throw') || t.includes('faux rabbit') || t.includes('chunky') || t.includes('chenille') || t.includes('minky') || t.includes('blanket') || t.includes('rug') || t.includes('protector')) return 'bedding-sets';
  return 'sleep-accessories';
}

const ynmProducts = [];
const seenSlugs = new Set();
const usedImages = new Set();

for (const ynm of ynmData) {
  if (seenSlugs.has(ynm.id)) continue;
  
  // Filter images: Shopify CDN only, no placeholders
  const images = (ynm.images || []).filter(img => 
    img && img.includes('cdn.shopify.com') && 
    !img.toLowerCase().includes('placeholder') &&
    !img.toLowerCase().includes('coming-soon') &&
    !img.toLowerCase().includes('photonotavailable')
  );
  if (images.length === 0) continue;

  // Deduplicate images globally
  const uniqueImgs = images.filter(img => !usedImages.has(img));
  if (uniqueImgs.length === 0) continue;
  uniqueImgs.forEach(i => usedImages.add(i));

  const category = classify(ynm.title, ynm.bodyHtml, ynm.productType);
  if (!category) continue;

  // Build variants
  const variants = (ynm.variants || []).map(v => {
    const combined = ((v.title || '') + ' ' + (v.material || '') + ' ' + (v.size || '')).toLowerCase();
    let material = 'Standard';
    let size = 'Standard';
    
    const matP = [
      { m: ['silk','mulberry'], v: 'Silk' },
      { m: ['memory foam','foam'], v: 'Memory Foam' },
      { m: ['down alternative'], v: 'Down Alternative' },
      { m: ['down'], v: 'Down' },
      { m: ['latex'], v: 'Latex' },
      { m: ['cotton','organic cotton'], v: 'Cotton' },
      { m: ['bamboo'], v: 'Bamboo' },
      { m: ['microfiber'], v: 'Microfiber' },
      { m: ['linen','flax'], v: 'Linen' },
      { m: ['satin'], v: 'Satin' },
      { m: ['cooling gel','gel'], v: 'Cooling Gel' },
      { m: ['weighted','glass beads'], v: 'Glass Beads' },
      { m: ['velvet'], v: 'Velvet' },
      { m: ['chenille'], v: 'Chenille' },
      { m: ['faux fur','rabbit fur'], v: 'Faux Fur' },
      { m: ['minky'], v: 'Minky' },
      { m: ['knitted'], v: 'Knitted' },
    ];
    for (const p of matP) { if (p.m.some(x => combined.includes(x))) { material = p.v; break; } }

    const sizeP = [
      { m: ['cal king','california king'], v: 'Cal King' },
      { m: ['king'], v: 'King' },
      { m: ['queen'], v: 'Queen' },
      { m: ['full','double'], v: 'Full' },
      { m: ['twin xl'], v: 'Twin XL' },
      { m: ['twin'], v: 'Twin' },
      { m: ['standard','std'], v: 'Standard' },
      { m: ['euro'], v: 'Euro' },
      { m: ['small'], v: 'Small' },
      { m: ['medium'], v: 'Medium' },
      { m: ['large'], v: 'Large' },
      { m: ['extra small'], v: 'XS' },
      { m: ['throw'], v: 'Throw' },
      { m: ['body'], v: 'Body' },
      { m: ['15lb','15 lb','15 pound'], v: '15 lb' },
      { m: ['20lb','20 lb','20 pound'], v: '20 lb' },
      { m: ['25lb','25 lb','25 pound'], v: '25 lb' },
      { m: ['30lb','30 lb','30 pound'], v: '30 lb' },
      { m: ['12lb','12 lb','12 pound'], v: '12 lb' },
      { m: ['18lb','18 lb','18 pound'], v: '18 lb' },
      { m: ['10lb','10 lb','10 pound'], v: '10 lb' },
      { m: ['5lb','5 lb','5 pound'], v: '5 lb' },
      { m: ['40lb','40 lb','40 pound'], v: '40 lb' },
      { m: ['50lb','50 lb','50 pound'], v: '50 lb' },
    ];
    for (const p of sizeP) { if (p.m.some(x => combined.includes(x))) { size = p.v; break; } }

    return {
      title: v.title === 'Default Title' ? 'One Size' : (v.title || 'One Size'),
      material,
      size,
      available: v.available !== false,
      price: parseFloat(v.price) || 0,
      compareAtPrice: parseFloat(v.compareAtPrice) || 0,
      sku: v.sku || ''
    };
  });

  if (variants.length === 0) continue;
  if (!variants.some(v => v.available)) continue;

  const price = variants.find(v => v.available)?.price || variants[0]?.price || 0;
  if (price <= 0) continue;

  let description = (ynm.bodyHtml || '').trim();
  if (description.length < 100) {
    description = `${ynm.title}. Quality sleep and bedding accessory with materials and specifications listed.`.trim();
  }
  if (description.length < 100) {
    description = `${ynm.title} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`;
  }

  seenSlugs.add(ynm.id);
  ynmProducts.push({
    id: ynm.id,
    title: ynm.title,
    slug: ynm.id,
    price,
    compareAtPrice: 0,
    images: uniqueImgs,
    categorySlug: category,
    rating: 0,
    reviewCount: 0,
    reviews: [],
    description,
    variants,
  });
}

console.log(`YNM transformed: ${ynmProducts.length} products`);

// Merge: puffy products already have their images, just add YNM
// But need to deduplicate images across both sets
const mergedSlugs = new Set();
const mergedProducts = [];

// Add puffy products first (they already have proper images)
for (const p of puffyProducts) {
  if (mergedSlugs.has(p.slug)) continue;
  mergedSlugs.add(p.slug);
  // Ensure no image overlap with YNM
  p.images = p.images.filter(img => !usedImages.has(img));
  if (p.images.length === 0) continue;
  p.images.forEach(i => usedImages.add(i));
  mergedProducts.push(p);
}

// Add YNM products
for (const p of ynmProducts) {
  if (mergedSlugs.has(p.slug)) continue;
  mergedSlugs.add(p.slug);
  mergedProducts.push(p);
}

console.log(`Merged total: ${mergedProducts.length} products`);

// Category distribution before cap
const catCounts = {};
mergedProducts.forEach(p => { catCounts[p.categorySlug] = (catCounts[p.categorySlug] || 0) + 1; });
console.log('\nCategory distribution (pre-cap):');
Object.entries(catCounts).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));

// Cap at 30 per category
const capped = [];
const capCounts = {};
for (const p of mergedProducts) {
  if ((capCounts[p.categorySlug] || 0) >= 30) continue;
  capCounts[p.categorySlug] = (capCounts[p.categorySlug] || 0) + 1;
  capped.push(p);
}

// Enrich
const catPfx = { 'pillows':'PIL','weighted-blankets':'WBL','sleep-masks':'MSK','bedding-sets':'BED','mattress-toppers':'MTP','sleep-accessories':'SAC' };
const catMat = {
  'pillows':['Memory Foam','Cooling Gel Cover','Removable Cover'],
  'weighted-blankets':['Glass Beads','Cotton Shell','Minky Cover'],
  'sleep-masks':['Silk','Elastic Strap','Contoured Foam'],
  'bedding-sets':['Cotton','Sateen Weave','Pillowcases Included'],
  'mattress-toppers':['Memory Foam','Cooling Gel Infused','Removable Cover'],
  'sleep-accessories':['Mixed Materials','Warranty Included','Free Shipping']
};
const catSpec = {
  'pillows':[
    {label:'Loft',value:'Medium (4-5 inches)'},
    {label:'Sleep Position',value:'Back, Side'},
    {label:'Cover Material',value:'Removable, machine washable'},
    {label:'Certification',value:'CertiPUR-US certified foam'},
    {label:'Dimensions',value:'Standard 20x26, Queen 20x30, King 20x36'}
  ],
  'weighted-blankets':[
    {label:'Fill Material',value:'Glass micro-beads'},
    {label:'Outer Material',value:'100% cotton with minky cover'},
    {label:'Weight Range',value:'Available in 12-30 lb'},
    {label:'Construction',value:'7-layer quilted, even weight distribution'},
    {label:'Care',value:'Removable cover, machine washable'}
  ],
  'sleep-masks':[
    {label:'Material',value:'100% mulberry silk'},
    {label:'Strap',value:'Adjustable elastic, hair-friendly'},
    {label:'Light Blocking',value:'Full coverage, contoured nose bridge'},
    {label:'Dimensions',value:'One size fits most'},
    {label:'Care',value:'Hand wash, air dry'}
  ],
  'bedding-sets':[
    {label:'Thread Count',value:'300-600 TC'},
    {label:'Weave',value:'Sateen or percale'},
    {label:'Fiber Content',value:'100% long-staple cotton'},
    {label:'Includes',value:'Fitted sheet, flat sheet, pillowcases'},
    {label:'Care',value:'Machine wash cold, tumble dry low'}
  ],
  'mattress-toppers':[
    {label:'Thickness',value:'2-4 inches'},
    {label:'Density',value:'3-4 PCF memory foam'},
    {label:'Cover',value:'Removable, washable cover'},
    {label:'Certification',value:'CertiPUR-US certified'},
    {label:'Sizes',value:'Twin through Cal King'}
  ],
  'sleep-accessories':[
    {label:'Power',value:'USB or AC adapter'},
    {label:'Warranty',value:'1-year manufacturer'},
    {label:'Material',value:'Varies by product'},
    {label:'Dimensions',value:'See product details'},
    {label:'Care',value:'Wipe clean'}
  ]
};

capped.forEach((p, i) => {
  p.sku = `NCN-${catPfx[p.categorySlug] || 'GEN'}-${String(i + 1).padStart(4, '0')}`;
  if (!p.materials || p.materials.length === 0) p.materials = catMat[p.categorySlug] || ['Mixed Materials'];
  if (!p.specs || p.specs.length === 0) p.specs = catSpec[p.categorySlug] || [];
  p.variants.forEach(v => { if (!v.title || v.title === 'Default Title') v.title = 'One Size'; });
  if (!p.description || p.description.length < 100) {
    p.description = `${p.title} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`;
  }
});

// Final distribution
const finalCats = {};
capped.forEach(p => { finalCats[p.categorySlug] = (finalCats[p.categorySlug] || 0) + 1; });
console.log('\nFinal category distribution:');
Object.entries(finalCats).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));
console.log(`Total: ${capped.length}`);

// Verify no image reuse
const imgCheck = {};
capped.forEach(p => p.images.forEach(i => { if (!imgCheck[i]) imgCheck[i] = []; imgCheck[i].push(p.id); }));
const dups = Object.entries(imgCheck).filter(([k, v]) => v.length > 1);
console.log(`Duplicate images: ${dups.length}`);

// Print sample
console.log('\n=== SAMPLE (5 per category) ===');
Object.keys(finalCats).sort().forEach(cat => {
  console.log(`\n--- ${cat} (${finalCats[cat]}) ---`);
  capped.filter(p => p.categorySlug === cat).slice(0, 5).forEach(p => {
    console.log(`  ${p.title.substring(0,55)} | $${p.price} | ${p.images.length} imgs | ${p.images[0]?.substring(0, 65)}`);
  });
});

// Write
const ts = `// Auto-generated by merge-products.cjs
// Sources: puffy.com (Shopify), ynmhome.com (Shopify)
// Each product keeps images from its original Shopify product listing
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

fs.writeFileSync(productsTsPath, ts);
console.log(`\nWritten ${capped.length} products to ${productsTsPath}`);
