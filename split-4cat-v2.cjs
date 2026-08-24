const fs = require('fs');
const path = require('path');

// Read YNM raw products
const ynmData = JSON.parse(fs.readFileSync(path.join(__dirname, 'ynm-products.json'), 'utf-8'));
console.log(`YNM raw: ${ynmData.length} products`);

function isPlaceholder(url) {
  const l = (url || '').toLowerCase();
  return l.includes('placeholder') || l.includes('coming-soon') || l.includes('photonotavailable') || l.includes('no-image');
}

function classify4(title, variantTitle, material, size, productType) {
  const t = ((title || '') + ' ' + (variantTitle || '') + ' ' + (material || '') + ' ' + (size || '') + ' ' + (productType || '')).toLowerCase();
  if (t.includes('worry-free') || t.includes('seel') || t.includes('christmas stocking') || t.includes('pet bed') || t.includes('nonwoven bag')) return null;

  // Cat 4: Throws & Accessories — throws, pillows, sleep masks, mattress pads/toppers, weighted eye mask, weighted wrap
  if (t.includes('sleep mask') || t.includes('eye mask')) return 'throws-accessories';
  if (t.includes('pillow') && !t.includes('pillowcase') && !t.includes('sheet')) return 'throws-accessories';
  if (t.includes('mattress pad') || t.includes('mattress topper') || t.includes('deluxe topper') || t.includes('relief layer')) return 'throws-accessories';
  if (t.includes('mattress protector')) return 'throws-accessories';
  if (t.includes('weighted wrap')) return 'throws-accessories';
  // Throws: faux fur, chunky knit, chenille throw, chunky cable
  if (t.includes('faux rabbit') || t.includes('faux fur') || t.includes('chunky cable') || t.includes('chenille throw') || t.includes('chunky knit throw') || t.includes('minky throw')) return 'throws-accessories';

  // Cat 3: Mattresses & Frames — mattresses, smart bed sets, bed frames, adjustable bases, swivel chairs
  if (t.includes('smart bed set') || (t.includes('mattress') && !t.includes('topper') && !t.includes('pad') && !t.includes('protector'))) return 'mattresses-frames';
  if (t.includes('bed frame') || t.includes('adjustable base') || t.includes('swivel chair') || t.includes('capri') || t.includes('milan') || t.includes('dusk bed') || t.includes('zen bed') || t.includes('serenity') || t.includes('foundation')) return 'mattresses-frames';

  // Cat 1: Weighted Blankets
  if (t.includes('weighted blanket') || t.includes('gravity blanket') || t.includes('weighted comforter') || t.includes('knitted weighted') || t.includes('exclusive') && t.includes('weighted') || t.includes('cooling') && t.includes('weighted') || t.includes('sherpa') && t.includes('weighted') || t.includes('soft fuzzy') && t.includes('weighted') || t.includes('three-piece') && t.includes('weighted')) return 'weighted-blankets';

  // Cat 2: Bedding & Sheets — sheets, duvet covers, comforters, pillowcases, blankets, rugs
  if (t.includes('sheet') || t.includes('duvet') || t.includes('comforter') || t.includes('quilt') || t.includes('bedding') || t.includes('pillowcase') || t.includes('coverlet') || t.includes('blanket') || t.includes('rug')) return 'bedding-sheets';

  return 'bedding-sheets';
}

function parseMatSize(v) {
  const combined = ((v.title || '') + ' ' + (v.option1 || '') + ' ' + (v.option2 || '') + ' ' + (v.material || '') + ' ' + (v.size || '')).toLowerCase();
  let material = 'Standard', size = 'Standard';
  const matP = [
    { m: ['silk','mulberry'], v: 'Silk' }, { m: ['memory foam','foam'], v: 'Memory Foam' },
    { m: ['down alternative'], v: 'Down Alternative' }, { m: ['down'], v: 'Down' },
    { m: ['latex'], v: 'Latex' }, { m: ['cotton','organic cotton'], v: 'Cotton' },
    { m: ['bamboo'], v: 'Bamboo' }, { m: ['microfiber'], v: 'Microfiber' },
    { m: ['linen','flax'], v: 'Linen' }, { m: ['satin'], v: 'Satin' },
    { m: ['cooling gel','gel'], v: 'Cooling Gel' }, { m: ['weighted','glass beads'], v: 'Glass Beads' },
    { m: ['velvet'], v: 'Velvet' }, { m: ['chenille'], v: 'Chenille' },
    { m: ['faux fur','rabbit fur'], v: 'Faux Fur' }, { m: ['minky'], v: 'Minky' },
    { m: ['knitted'], v: 'Knitted' }, { m: ['sherpa','fleece'], v: 'Sherpa Fleece' },
    { m: ['polyester'], v: 'Polyester' }, { m: ['pe-nylon','nylon'], v: 'Nylon Blend' },
  ];
  for (const p of matP) { if (p.m.some(x => combined.includes(x))) { material = p.v; break; } }
  const sizeP = [
    { m: ['cal king','california king'], v: 'Cal King' }, { m: ['king'], v: 'King' },
    { m: ['queen'], v: 'Queen' }, { m: ['full','double'], v: 'Full' },
    { m: ['twin xl'], v: 'Twin XL' }, { m: ['twin'], v: 'Twin' },
    { m: ['standard','std'], v: 'Standard' }, { m: ['euro'], v: 'Euro' },
    { m: ['small'], v: 'Small' }, { m: ['medium'], v: 'Medium' },
    { m: ['large'], v: 'Large' }, { m: ['extra small','xs'], v: 'XS' },
    { m: ['throw'], v: 'Throw' }, { m: ['body'], v: 'Body' },
    { m: ['50lb','50 lb','50 pound'], v: '50 lb' },
    { m: ['40lb','40 lb','40 pound'], v: '40 lb' },
    { m: ['30lb','30 lb','30 pound'], v: '30 lb' },
    { m: ['25lb','25 lb','25 pound'], v: '25 lb' },
    { m: ['20lb','20 lb','20 pound'], v: '20 lb' },
    { m: ['18lb','18 lb','18 pound'], v: '18 lb' },
    { m: ['17lb','17 lb','17 pound'], v: '17 lb' },
    { m: ['15lb','15 lb','15 pound'], v: '15 lb' },
    { m: ['12lb','12 lb','12 pound'], v: '12 lb' },
    { m: ['10lb','10 lb','10 pound'], v: '10 lb' },
    { m: ['7lb','7 lb','7 pound'], v: '7 lb' },
    { m: ['5lb','5 lb','5 pound'], v: '5 lb' },
  ];
  for (const p of sizeP) { if (p.m.some(x => combined.includes(x))) { size = p.v; break; } }
  return { material, size };
}

// Step 1: Process YNM — split variants, each gets a unique image from parent pool
const ynmProducts = [];
const seenSlugs = new Set();
const usedImages = new Set();

for (const ynm of ynmData) {
  const allImages = (ynm.images || []).filter(img =>
    img && img.includes('cdn.shopify.com') && !isPlaceholder(img)
  );
  if (allImages.length === 0) continue;

  const availableVariants = (ynm.variants || []).filter(v => v.available !== false && parseFloat(v.price) > 0);
  if (availableVariants.length === 0) continue;

  if (availableVariants.length <= 1) {
    // Single variant
    const imgs = allImages.filter(i => !usedImages.has(i));
    if (imgs.length === 0) continue;
    imgs.forEach(i => usedImages.add(i));
    if (seenSlugs.has(ynm.id)) continue;
    seenSlugs.add(ynm.id);
    const v = availableVariants[0];
    const { material, size } = parseMatSize(v);
    const cat = classify4(ynm.title, v.title, material, size, ynm.productType);
    if (!cat) continue;
    const price = parseFloat(v.price);
    if (price <= 0) continue;
    let desc = (ynm.bodyHtml || '').trim();
    if (desc.length < 100) desc = `${ynm.title} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`;
    ynmProducts.push({
      id: ynm.id, title: ynm.title, slug: ynm.id,
      price, compareAtPrice: parseFloat(v.compareAtPrice) || 0,
      images: imgs, categorySlug: cat,
      rating: 0, reviewCount: 0, reviews: [], description: desc,
      variants: [{ title: v.title === 'Default Title' ? 'One Size' : (v.title || 'One Size'), material, size, available: true, price, compareAtPrice: parseFloat(v.compareAtPrice) || 0, sku: v.sku || '' }],
    });
    continue;
  }

  // Multi-variant: split each into own product with rotated image
  let imgIdx = 0;
  for (const v of availableVariants) {
    let img = null;
    while (imgIdx < allImages.length) {
      if (!usedImages.has(allImages[imgIdx])) { img = allImages[imgIdx]; usedImages.add(img); break; }
      imgIdx++;
    }
    if (!img) continue;

    const { material, size } = parseMatSize(v);
    const cat = classify4(ynm.title, v.title, material, size, ynm.productType);
    if (!cat) continue;
    const price = parseFloat(v.price);
    if (price <= 0) continue;

    const vSlug = ynm.id + '-' + size.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + material.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (seenSlugs.has(vSlug)) continue;
    seenSlugs.add(vSlug);

    const displayTitle = ynm.title + ' — ' + (v.title === 'Default Title' ? (size + ' / ' + material) : v.title);
    let desc = (ynm.bodyHtml || '').trim();
    if (desc.length < 100) desc = `${displayTitle} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`;

    ynmProducts.push({
      id: vSlug, title: displayTitle, slug: vSlug,
      price, compareAtPrice: parseFloat(v.compareAtPrice) || 0,
      images: [img], categorySlug: cat,
      rating: 0, reviewCount: 0, reviews: [], description: desc,
      variants: [{ title: v.title === 'Default Title' ? 'One Size' : (v.title || 'One Size'), material, size, available: true, price, compareAtPrice: parseFloat(v.compareAtPrice) || 0, sku: v.sku || '' }],
    });
    imgIdx++;
  }
}
console.log(`YNM split: ${ynmProducts.length} products`);

// Step 2: Add Puffy products (read from existing products.ts — they have correct images)
const existingContent = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf-8');
const existingMatch = existingContent.match(/products[^=]*=\s*(\[[\s\S]*\]);/);
const existingPuffy = existingMatch ? JSON.parse(existingMatch[1]) : [];

// Reclassify puffy products
existingPuffy.forEach(p => {
  const t = p.title.toLowerCase();
  // Puffy products keep their images — just reclassify
  if (t.includes('smart bed set') || (t.includes('mattress') && !t.includes('topper') && !t.includes('pad') && !t.includes('protector'))) {
    p.categorySlug = 'mattresses-frames';
  } else if (t.includes('bed frame') || t.includes('adjustable base') || t.includes('swivel chair') || t.includes('capri') || t.includes('milan') || t.includes('dusk') || t.includes('zen') || t.includes('serenity') || t.includes('foundation')) {
    p.categorySlug = 'mattresses-frames';
  } else if (t.includes('sleep mask') || t.includes('eye mask') || t.includes('pillow') && !t.includes('pillowcase') || t.includes('mattress pad') || t.includes('mattress topper') || t.includes('mattress protector')) {
    p.categorySlug = 'throws-accessories';
  } else if (t.includes('weighted blanket')) {
    p.categorySlug = 'weighted-blankets';
  } else {
    p.categorySlug = 'bedding-sheets';
  }
  // Skip images already used by YNM
  p.images = p.images.filter(i => !usedImages.has(i));
  if (p.images.length > 0) p.images.forEach(i => usedImages.add(i));
});

// Step 3: Merge
const mergedSlugs = new Set();
const merged = [];
for (const p of [...existingPuffy, ...ynmProducts]) {
  if (mergedSlugs.has(p.slug)) continue;
  if (!p.images || p.images.length === 0) continue;
  mergedSlugs.add(p.slug);
  merged.push(p);
}
console.log(`Merged: ${merged.length} products`);

// Pre-cap distribution
const preCap = {};
merged.forEach(p => { preCap[p.categorySlug] = (preCap[p.categorySlug] || 0) + 1; });
console.log('\nPre-cap:');
Object.entries(preCap).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));

// Cap at 30
const capped = [];
const capCounts = {};
for (const p of merged) {
  if ((capCounts[p.categorySlug] || 0) >= 30) continue;
  capCounts[p.categorySlug] = (capCounts[p.categorySlug] || 0) + 1;
  capped.push(p);
}

// Enrich
const catPfx = { 'weighted-blankets':'WBL','bedding-sheets':'BED','mattresses-frames':'MFR','throws-accessories':'THR' };
const catMat = {
  'weighted-blankets':['Glass Beads','Cotton Shell','Minky Cover'],
  'bedding-sheets':['Cotton','Sateen Weave','Pillowcases Included'],
  'mattresses-frames':['Memory Foam','Hybrid Construction','Warranty Included'],
  'throws-accessories':['Memory Foam','Cooling Gel','Removable Cover'],
};
const catSpec = {
  'weighted-blankets':[
    {label:'Fill Material',value:'Glass micro-beads'},
    {label:'Outer Material',value:'100% cotton with minky cover'},
    {label:'Weight Range',value:'Available in 5-50 lb'},
    {label:'Construction',value:'7-layer quilted, even weight distribution'},
    {label:'Care',value:'Removable cover, machine washable'}
  ],
  'bedding-sheets':[
    {label:'Thread Count',value:'300-600 TC'},
    {label:'Weave',value:'Sateen or percale'},
    {label:'Fiber Content',value:'100% long-staple cotton or bamboo'},
    {label:'Includes',value:'Fitted sheet, flat sheet, pillowcases'},
    {label:'Care',value:'Machine wash cold, tumble dry low'}
  ],
  'mattresses-frames':[
    {label:'Construction',value:'Memory foam or hybrid'},
    {label:'Height',value:'12-16 inches'},
    {label:'Certification',value:'CertiPUR-US certified foam'},
    {label:'Warranty',value:'Manufacturer warranty included'},
    {label:'Sizes',value:'Twin through Cal King'}
  ],
  'throws-accessories':[
    {label:'Material',value:'Varies — memory foam, silk, cotton, chenille'},
    {label:'Sleep Position',value:'Back, Side, Stomach'},
    {label:'Cover',value:'Removable, machine washable where applicable'},
    {label:'Certification',value:'CertiPUR-US certified where applicable'},
    {label:'Dimensions',value:'See product details'}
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
console.log('\nFinal:');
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
    console.log(`  ${p.title.substring(0,58)} | $${p.price} | ${p.images[0]?.substring(0, 60)}`);
  });
});

const ts = `// Auto-generated by split-4cat-v2.cjs
// Sources: puffy.com (Shopify), ynmhome.com (Shopify)
// 4 categories: Weighted Blankets / Bedding & Sheets / Mattresses & Frames / Throws & Accessories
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
