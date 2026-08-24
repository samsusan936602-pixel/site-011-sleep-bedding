const fs = require('fs');
const path = require('path');

// Read YNM products
const ynmData = JSON.parse(fs.readFileSync(path.join(__dirname, 'ynm-products.json'), 'utf-8'));
console.log(`YNM raw products: ${ynmData.length}`);

// Read existing puffy products
const content = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf-8');
const match = content.match(/products[^=]*=\s*(\[[\s\S]*\]);/);
const puffyProducts = match ? JSON.parse(match[1]) : [];
console.log(`Puffy products: ${puffyProducts.length}`);

function classify(title, variantTitle, material, size) {
  const t = ((title || '') + ' ' + (variantTitle || '') + ' ' + (material || '') + ' ' + (size || '')).toLowerCase();
  if (t.includes('worry-free') || t.includes('seel') || t.includes('christmas stocking') || t.includes('pet bed') || t.includes('nonwoven bag')) return null;
  if (t.includes('sleep mask') || t.includes('eye mask')) return 'sleep-masks';
  if (t.includes('mattress topper') || t.includes('mattress pad')) return 'mattress-toppers';
  if (t.includes('weighted blanket') || t.includes('gravity blanket') || t.includes('weighted comforter') || t.includes('knitted weighted')) return 'weighted-blankets';
  if (t.includes('pillow') && !t.includes('pillowcase')) return 'pillows';
  if (t.includes('duvet cover') || t.includes('sheet') || t.includes('comforter') || t.includes('quilt') || t.includes('bedding') || t.includes('pillowcase') || t.includes('coverlet') || t.includes('throw') || t.includes('faux rabbit') || t.includes('chunky') || t.includes('chenille') || t.includes('minky') || t.includes('blanket') || t.includes('rug') || t.includes('protector')) return 'bedding-sets';
  return 'sleep-accessories';
}

// Step 1: Split YNM multi-variant products — each variant becomes its own product with a unique image
const ynmSplit = [];
const seenSlugs = new Set();
const usedImages = new Set();

for (const ynm of ynmData) {
  // Filter valid images
  const allImages = (ynm.images || []).filter(img =>
    img && img.includes('cdn.shopify.com') &&
    !img.toLowerCase().includes('placeholder') &&
    !img.toLowerCase().includes('coming-soon') &&
    !img.toLowerCase().includes('photonotavailable')
  );
  if (allImages.length === 0) continue;

  const availableVariants = (ynm.variants || []).filter(v => v.available !== false && parseFloat(v.price) > 0);
  if (availableVariants.length === 0) continue;

  if (availableVariants.length <= 1) {
    // Single variant — keep as is
    if (seenSlugs.has(ynm.id)) continue;
    const imgs = allImages.filter(i => !usedImages.has(i));
    if (imgs.length === 0) continue;
    imgs.forEach(i => usedImages.add(i));
    seenSlugs.add(ynm.id);
    const v = availableVariants[0];
    const cat = classify(ynm.title, v.title, v.material, v.size);
    if (!cat) continue;
    ynmSplit.push({
      id: ynm.id, title: ynm.title, slug: ynm.id,
      price: parseFloat(v.price), compareAtPrice: parseFloat(v.compareAtPrice) || 0,
      images: imgs, categorySlug: cat,
      rating: 0, reviewCount: 0, reviews: [],
      description: (ynm.bodyHtml || '').length > 100 ? ynm.bodyHtml : `${ynm.title} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`,
      variants: [{
        title: v.title === 'Default Title' ? 'One Size' : (v.title || 'One Size'),
        material: v.material || 'Standard', size: v.size || 'Standard',
        available: true, price: parseFloat(v.price),
        compareAtPrice: parseFloat(v.compareAtPrice) || 0, sku: v.sku || ''
      }],
    });
    continue;
  }

  // Multi-variant: split each variant into its own product
  let imgIdx = 0;
  for (const v of availableVariants) {
    // Find next unused image
    let img = null;
    while (imgIdx < allImages.length) {
      if (!usedImages.has(allImages[imgIdx])) {
        img = allImages[imgIdx];
        usedImages.add(img);
        break;
      }
      imgIdx++;
    }
    if (!img) continue;

    const variantSlug = ynm.id + '-' + (v.size || 'std').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + (v.material || 'std').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (seenSlugs.has(variantSlug)) continue;
    seenSlugs.add(variantSlug);

    const cat = classify(ynm.title, v.title, v.material, v.size);
    if (!cat) continue;

    const displayTitle = ynm.title + ' — ' + (v.title === 'Default Title' ? (v.size + ' / ' + v.material) : v.title);

    ynmSplit.push({
      id: variantSlug, title: displayTitle, slug: variantSlug,
      price: parseFloat(v.price), compareAtPrice: parseFloat(v.compareAtPrice) || 0,
      images: [img], categorySlug: cat,
      rating: 0, reviewCount: 0, reviews: [],
      description: (ynm.bodyHtml || '').length > 100 ? ynm.bodyHtml : `${displayTitle} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`,
      variants: [{
        title: v.title === 'Default Title' ? 'One Size' : (v.title || 'One Size'),
        material: v.material || 'Standard', size: v.size || 'Standard',
        available: true, price: parseFloat(v.price),
        compareAtPrice: parseFloat(v.compareAtPrice) || 0, sku: v.sku || ''
      }],
    });
    imgIdx++;
  }
}
console.log(`YNM after variant split: ${ynmSplit.length} products`);

// Step 2: Merge with Puffy products
const mergedSlugs = new Set();
const mergedProducts = [];

// Add Puffy products (already have proper images)
for (const p of puffyProducts) {
  if (mergedSlugs.has(p.slug)) continue;
  // Skip images already used by YNM
  p.images = p.images.filter(i => !usedImages.has(i));
  if (p.images.length === 0) continue;
  p.images.forEach(i => usedImages.add(i));
  mergedSlugs.add(p.slug);
  mergedProducts.push(p);
}

// Add YNM products
for (const p of ynmSplit) {
  if (mergedSlugs.has(p.slug)) continue;
  mergedSlugs.add(p.slug);
  mergedProducts.push(p);
}

console.log(`Merged total: ${mergedProducts.length} products`);

// Step 3: Category distribution
const catCounts = {};
mergedProducts.forEach(p => { catCounts[p.categorySlug] = (catCounts[p.categorySlug] || 0) + 1; });
console.log('\nCategory distribution (pre-cap):');
Object.entries(catCounts).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));

// Step 4: Cap at 30 per category
const capped = [];
const capCounts = {};
for (const p of mergedProducts) {
  if ((capCounts[p.categorySlug] || 0) >= 30) continue;
  capCounts[p.categorySlug] = (capCounts[p.categorySlug] || 0) + 1;
  capped.push(p);
}

// Step 5: Enrich
const catPfx = { 'pillows':'PIL','weighted-blankets':'WBL','sleep-masks':'MSK','bedding-sets':'BED','mattress-toppers':'MTP','sleep-accessories':'SAC' };
const catMat = { 'pillows':['Memory Foam','Cooling Gel Cover','Removable Cover'],'weighted-blankets':['Glass Beads','Cotton Shell','Minky Cover'],'sleep-masks':['Silk','Elastic Strap','Contoured Foam'],'bedding-sets':['Cotton','Sateen Weave','Pillowcases Included'],'mattress-toppers':['Memory Foam','Cooling Gel Infused','Removable Cover'],'sleep-accessories':['Mixed Materials','Warranty Included','Free Shipping'] };
const catSpec = { 'pillows':[{label:'Loft',value:'Medium (4-5 inches)'},{label:'Sleep Position',value:'Back, Side'},{label:'Cover Material',value:'Removable, machine washable'},{label:'Certification',value:'CertiPUR-US certified foam'},{label:'Dimensions',value:'Standard 20x26, Queen 20x30, King 20x36'}],'weighted-blankets':[{label:'Fill Material',value:'Glass micro-beads'},{label:'Outer Material',value:'100% cotton with minky cover'},{label:'Weight Range',value:'Available in 12-30 lb'},{label:'Construction',value:'7-layer quilted, even weight distribution'},{label:'Care',value:'Removable cover, machine washable'}],'sleep-masks':[{label:'Material',value:'100% mulberry silk'},{label:'Strap',value:'Adjustable elastic, hair-friendly'},{label:'Light Blocking',value:'Full coverage, contoured nose bridge'},{label:'Dimensions',value:'One size fits most'},{label:'Care',value:'Hand wash, air dry'}],'bedding-sets':[{label:'Thread Count',value:'300-600 TC'},{label:'Weave',value:'Sateen or percale'},{label:'Fiber Content',value:'100% long-staple cotton'},{label:'Includes',value:'Fitted sheet, flat sheet, pillowcases'},{label:'Care',value:'Machine wash cold, tumble dry low'}],'mattress-toppers':[{label:'Thickness',value:'2-4 inches'},{label:'Density',value:'3-4 PCF memory foam'},{label:'Cover',value:'Removable, washable cover'},{label:'Certification',value:'CertiPUR-US certified'},{label:'Sizes',value:'Twin through Cal King'}],'sleep-accessories':[{label:'Power',value:'USB or AC adapter'},{label:'Warranty',value:'1-year manufacturer'},{label:'Material',value:'Varies by product'},{label:'Dimensions',value:'See product details'},{label:'Care',value:'Wipe clean'}] };

capped.forEach((p, i) => {
  p.sku = `NCN-${catPfx[p.categorySlug] || 'GEN'}-${String(i + 1).padStart(4, '0')}`;
  if (!p.materials || p.materials.length === 0) p.materials = catMat[p.categorySlug] || ['Mixed Materials'];
  if (!p.specs || p.specs.length === 0) p.specs = catSpec[p.categorySlug] || [];
  p.variants.forEach(v => { if (!v.title || v.title === 'Default Title') v.title = 'One Size'; });
  if (!p.description || p.description.length < 100) {
    p.description = `${p.title} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`;
  }
});

// Step 6: Verify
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
console.log('\n=== SAMPLE (3 per category) ===');
Object.keys(finalCats).sort().forEach(cat => {
  console.log(`\n--- ${cat} (${finalCats[cat]}) ---`);
  capped.filter(p => p.categorySlug === cat).slice(0, 3).forEach(p => {
    console.log(`  ${p.title.substring(0,55)} | $${p.price} | ${p.images[0]?.substring(0, 65)}`);
  });
});

// Write
const ts = `// Auto-generated by merge-split.cjs
// Sources: puffy.com (Shopify), ynmhome.com (Shopify)
// Each product keeps images from its original Shopify product listing
// Variant-split products get rotated images from parent's image array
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
