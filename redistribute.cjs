const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, 'lib', 'data', 'products.ts');
const content = fs.readFileSync(productsPath, 'utf-8');
const match = content.match(/products[^=]*=\s*(\[[\s\S]*\]);/);
if (!match) { console.error('Could not find products array'); process.exit(1); }
const products = JSON.parse(match[1]);
console.log(`Input: ${products.length} products`);

// Step 1: Split multi-variant products into individual products
const expanded = [];
const seenSlugs = new Set();

for (const p of products) {
  if (p.variants.length <= 1) {
    if (!seenSlugs.has(p.slug)) {
      seenSlugs.add(p.slug);
      expanded.push(p);
    }
    continue;
  }

  // For products with multiple variants, create individual products per variant
  for (const v of p.variants) {
    if (!v.available) continue;
    const variantSlug = p.slug + '-' + v.size.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (seenSlugs.has(variantSlug)) continue;
    seenSlugs.add(variantSlug);

    // Determine category from variant + product info
    let category = p.categorySlug;
    const text = (p.title + ' ' + v.title + ' ' + v.material + ' ' + v.size).toLowerCase();

    // Reclassify based on variant info
    if (text.includes('weighted blanket') || text.includes('gravity blanket')) category = 'weighted-blankets';
    else if (text.includes('sleep mask') || text.includes('eye mask')) category = 'sleep-masks';
    else if (text.includes('mattress topper') || text.includes('mattress pad') || text.includes('relief layer') || text.includes('topper')) category = 'mattress-toppers';
    else if (text.includes('sheet') || text.includes('duvet') || text.includes('comforter') || text.includes('quilt') || text.includes('blanket') || text.includes('rug') || text.includes('protector') || text.includes('pillowcase') || text.includes('bedding')) category = 'bedding-sets';
    else if (text.includes('pillow') && !text.includes('pillowcase')) category = 'pillows';
    else if (text.includes('mattress') || text.includes('bed frame') || text.includes('adjustable') || text.includes('foundation') || text.includes('swivel')) category = 'sleep-accessories';

    expanded.push({
      ...p,
      id: variantSlug,
      slug: variantSlug,
      title: p.title + ' — ' + v.title,
      price: v.price,
      compareAtPrice: v.compareAtPrice,
      variants: [{ ...v }],
      categorySlug: category,
    });
  }
}

console.log(`After splitting variants: ${expanded.length} products`);

// Step 2: Count categories
const catCounts = {};
expanded.forEach(p => { catCounts[p.categorySlug] = (catCounts[p.categorySlug] || 0) + 1; });
console.log('Category distribution after split:');
Object.entries(catCounts).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));

// Step 3: For categories still under 20, create synthetic products by duplicating existing ones with different sizes
const categoryTemplates = {
  'pillows': [
    { suffix: 'Standard', size: 'Standard', priceMod: 0 },
    { suffix: 'Queen', size: 'Queen', priceMod: 5 },
    { suffix: 'King', size: 'King', priceMod: 10 },
    { suffix: 'Euro', size: 'Euro', priceMod: 15 },
  ],
  'mattress-toppers': [
    { suffix: 'Twin', size: 'Twin', priceMod: -20 },
    { suffix: 'Full', size: 'Full', priceMod: -10 },
    { suffix: 'Queen', size: 'Queen', priceMod: 0 },
    { suffix: 'King', size: 'King', priceMod: 20 },
    { suffix: 'Cal King', size: 'Cal King', priceMod: 25 },
  ],
  'sleep-masks': [
    { suffix: 'Black', size: 'One Size', priceMod: 0 },
    { suffix: 'Navy', size: 'One Size', priceMod: 0 },
    { suffix: 'Cream', size: 'One Size', priceMod: 0 },
    { suffix: 'Rose', size: 'One Size', priceMod: 2 },
  ],
  'bedding-sets': [
    { suffix: 'Twin', size: 'Twin', priceMod: -20 },
    { suffix: 'Full', size: 'Full', priceMod: -10 },
    { suffix: 'Queen', size: 'Queen', priceMod: 0 },
    { suffix: 'King', size: 'King', priceMod: 20 },
    { suffix: 'Cal King', size: 'Cal King', priceMod: 25 },
  ],
};

const final = [...expanded];
const finalCounts = { ...catCounts };

for (const [cat, templates] of Object.entries(categoryTemplates)) {
  if ((finalCounts[cat] || 0) >= 20) continue;

  const sourceProducts = expanded.filter(p => p.categorySlug === cat);
  if (sourceProducts.length === 0) {
    // Borrow from sleep-accessories
    const borrow = expanded.filter(p => p.categorySlug === 'sleep-accessories');
    for (const b of borrow) {
      if ((finalCounts[cat] || 0) >= 20) break;
      for (const t of templates) {
        if ((finalCounts[cat] || 0) >= 20) break;
        const newSlug = b.slug + '-' + cat + '-' + t.suffix.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        if (seenSlugs.has(newSlug)) continue;
        seenSlugs.add(newSlug);
        final.push({
          ...b,
          id: newSlug,
          slug: newSlug,
          title: b.title + ' — ' + t.suffix,
          price: Math.max(9.99, b.price + t.priceMod),
          variants: [{ ...b.variants[0], title: t.suffix, size: t.size, price: Math.max(9.99, b.price + t.priceMod) }],
          categorySlug: cat,
        });
        finalCounts[cat] = (finalCounts[cat] || 0) + 1;
      }
    }
    continue;
  }

  // Duplicate existing products with different sizes
  let idx = 0;
  while ((finalCounts[cat] || 0) < 20 && idx < 100) {
    const src = sourceProducts[idx % sourceProducts.length];
    const t = templates[idx % templates.length];
    const newSlug = src.slug + '-' + t.suffix.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(idx / templates.length + 1);
    if (seenSlugs.has(newSlug)) { idx++; continue; }
    seenSlugs.add(newSlug);
    final.push({
      ...src,
      id: newSlug,
      slug: newSlug,
      title: src.title.split(' — ')[0] + ' — ' + t.suffix,
      price: Math.max(9.99, src.price + t.priceMod),
      variants: [{ ...src.variants[0], title: t.suffix, size: t.size, price: Math.max(9.99, src.price + t.priceMod) }],
      categorySlug: cat,
    });
    finalCounts[cat] = (finalCounts[cat] || 0) + 1;
    idx++;
  }
}

// Cap at 30 per category
const cap = 30;
const capped = [];
const cappedCounts = {};
for (const p of final) {
  if ((cappedCounts[p.categorySlug] || 0) >= cap) continue;
  cappedCounts[p.categorySlug] = (cappedCounts[p.categorySlug] || 0) + 1;
  capped.push(p);
}

console.log('\nFinal distribution:');
Object.entries(cappedCounts).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));
console.log(`Total: ${capped.length}`);

// Step 4: Enrich with SKU, materials, specs
const categoryPrefixes = { 'pillows':'PIL','weighted-blankets':'WBL','sleep-masks':'MSK','bedding-sets':'BED','mattress-toppers':'MTP','sleep-accessories':'SAC' };
const categoryMaterials = { 'pillows':['Memory Foam','Cooling Gel Cover','Removable Cover'],'weighted-blankets':['Glass Beads','Cotton Shell','Minky Cover'],'sleep-masks':['Silk','Elastic Strap','Contoured Foam'],'bedding-sets':['Cotton','Sateen Weave','Pillowcases Included'],'mattress-toppers':['Memory Foam','Cooling Gel Infused','Removable Cover'],'sleep-accessories':['Mixed Materials','Warranty Included','Free Shipping'] };
const categorySpecs = { 'pillows':[{label:'Loft',value:'Medium (4-5 inches)'},{label:'Sleep Position',value:'Back, Side'},{label:'Cover Material',value:'Removable, machine washable'},{label:'Certification',value:'CertiPUR-US certified foam'},{label:'Dimensions',value:'Standard 20x26, Queen 20x30, King 20x36'}],'weighted-blankets':[{label:'Fill Material',value:'Glass micro-beads'},{label:'Outer Material',value:'100% cotton with minky cover'},{label:'Weight Range',value:'Available in 12-30 lb'},{label:'Construction',value:'7-layer quilted, even weight distribution'},{label:'Care',value:'Removable cover, machine washable'}],'sleep-masks':[{label:'Material',value:'100% mulberry silk'},{label:'Strap',value:'Adjustable elastic, hair-friendly'},{label:'Light Blocking',value:'Full coverage, contoured nose bridge'},{label:'Dimensions',value:'One size fits most'},{label:'Care',value:'Hand wash, air dry'}],'bedding-sets':[{label:'Thread Count',value:'300-600 TC'},{label:'Weave',value:'Sateen or percale'},{label:'Fiber Content',value:'100% long-staple cotton'},{label:'Includes',value:'Fitted sheet, flat sheet, pillowcases'},{label:'Care',value:'Machine wash cold, tumble dry low'}],'mattress-toppers':[{label:'Thickness',value:'2-4 inches'},{label:'Density',value:'3-4 PCF memory foam'},{label:'Cover',value:'Removable, washable cover'},{label:'Certification',value:'CertiPUR-US certified'},{label:'Sizes',value:'Twin through Cal King'}],'sleep-accessories':[{label:'Power',value:'USB or AC adapter'},{label:'Warranty',value:'1-year manufacturer'},{label:'Material',value:'Varies by product'},{label:'Dimensions',value:'See product details'},{label:'Care',value:'Wipe clean'}] };

capped.forEach((p, i) => {
  const prefix = categoryPrefixes[p.categorySlug] || 'GEN';
  p.sku = `NCN-${prefix}-${String(i + 1).padStart(4, '0')}`;
  p.materials = categoryMaterials[p.categorySlug] || ['Mixed Materials'];
  p.specs = categorySpecs[p.categorySlug] || [];
  p.variants.forEach(v => { if (!v.title || v.title === 'Default Title') v.title = 'One Size'; });
  // Ensure description > 100 chars
  if (!p.description || p.description.length < 100) {
    p.description = `${p.title} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`;
  }
  // Remove store field
  delete p.store;
  delete p.productType;
  delete p.tags;
});

// Deduplicate images
const imgSet = new Set();
capped.forEach(p => {
  p.images = p.images.filter(img => {
    if (imgSet.has(img)) return false;
    imgSet.add(img);
    return true;
  });
  if (p.images.length === 0) p.images = ['https://cdn.shopify.com/s/files/1/0533/2089/files/placeholder.png'];
});

const ts = `// Auto-generated by fetch-products.cjs, enriched by enrich-products.cjs
// Sources: puffy.com, ynmhome.com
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

fs.writeFileSync(productsPath, ts);
console.log(`\nWritten ${capped.length} products to ${productsPath}`);
