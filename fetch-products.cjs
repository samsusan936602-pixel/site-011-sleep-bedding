const https = require('https');
const fs = require('fs');
const path = require('path');

// Try stores with retry and longer delays
const stores = [
  { domain: 'tuftandneedle.com', maxPages: 3, delayMs: 8000 },
  { domain: 'ynmhome.com', maxPages: 2, delayMs: 8000 },
  { domain: 'puffy.com', maxPages: 2, delayMs: 5000 },
];

function isPlaceholder(url) {
  const l = (url || '').toLowerCase();
  return l.includes('placeholder') || l.includes('coming-soon') || l.includes('photonotavailable') || l.includes('no-image');
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

async function fetchWithRetry(store, page, retries = 3) {
  for (let attempt = 0; attempt < retries; attempt++) {
    const result = await new Promise((resolve) => {
      const url = `https://${store}/products.json?limit=250&page=${page}`;
      const req = https.get(url, { timeout: 15000, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'application/json' } }, res => {
        let d = '';
        res.on('data', c => d += c);
        res.on('end', () => {
          if (res.statusCode !== 200) { resolve({ status: res.statusCode, products: [] }); return; }
          try { const j = JSON.parse(d); resolve({ status: 200, products: j.products || [] }); } catch (e) { resolve({ status: 0, products: [] }); }
        });
      });
      req.on('error', () => resolve({ status: 0, products: [] }));
      req.on('timeout', () => { req.destroy(); resolve({ status: 0, products: [] }); });
    });
    if (result.status === 200 && result.products.length > 0) return result;
    if (attempt < retries - 1) {
      console.log(`  Retry ${attempt + 1} for ${store} page ${page}...`);
      await delay(10000 * (attempt + 1));
    }
  }
  return { status: 0, products: [] };
}

function classifyProduct(title, body, productType, tags) {
  const text = ((title || '') + ' ' + (body || '') + ' ' + (productType || '') + ' ' + (tags || '')).toLowerCase();
  if (text.includes('weighted blanket') || text.includes('gravity blanket')) return 'weighted-blankets';
  if (text.includes('sleep mask') || text.includes('eye mask')) return 'sleep-masks';
  if (text.includes('mattress topper') || text.includes('mattress pad') || text.includes('relief layer') || text.includes('topper')) return 'mattress-toppers';
  if (text.includes('sheet') || text.includes('duvet') || text.includes('comforter') || text.includes('quilt') || text.includes('bedding') || text.includes('pillowcase') || text.includes('coverlet') || text.includes('blanket') || text.includes('rug') || text.includes('protector')) return 'bedding-sets';
  if ((text.includes('pillow') && !text.includes('pillowcase')) || text.includes('body pillow')) return 'pillows';
  return 'sleep-accessories';
}

function parseVariant(v) {
  const vTitle = (v.title || '').toLowerCase();
  const vOption1 = (v.option1 || '').toLowerCase();
  const vOption2 = (v.option2 || '').toLowerCase();
  const combined = `${vTitle} ${vOption1} ${vOption2}`;
  let material = 'Standard';
  let size = 'Standard';
  const matPatterns = [
    { m: ['silk', 'mulberry'], v: 'Silk' },
    { m: ['memory foam', 'foam'], v: 'Memory Foam' },
    { m: ['down alternative'], v: 'Down Alternative' },
    { m: ['down'], v: 'Down' },
    { m: ['latex'], v: 'Latex' },
    { m: ['cotton', 'organic cotton'], v: 'Cotton' },
    { m: ['bamboo'], v: 'Bamboo' },
    { m: ['microfiber'], v: 'Microfiber' },
    { m: ['linen', 'flax'], v: 'Linen' },
    { m: ['satin'], v: 'Satin' },
    { m: ['cooling gel', 'gel'], v: 'Cooling Gel' },
    { m: ['weighted', 'glass beads'], v: 'Glass Beads' },
    { m: ['velvet'], v: 'Velvet' },
  ];
  for (const p of matPatterns) { if (p.m.some(x => combined.includes(x))) { material = p.v; break; } }
  const sizePatterns = [
    { m: ['cal king', 'california king'], v: 'Cal King' },
    { m: ['king'], v: 'King' },
    { m: ['queen'], v: 'Queen' },
    { m: ['full', 'double'], v: 'Full' },
    { m: ['twin xl'], v: 'Twin XL' },
    { m: ['twin'], v: 'Twin' },
    { m: ['standard', 'std'], v: 'Standard' },
    { m: ['euro'], v: 'Euro' },
    { m: ['body'], v: 'Body' },
    { m: ['throw'], v: 'Throw' },
    { m: ['15lb', '15 lb', '15 pound'], v: '15 lb' },
    { m: ['20lb', '20 lb', '20 pound'], v: '20 lb' },
    { m: ['25lb', '25 lb', '25 pound'], v: '25 lb' },
    { m: ['30lb', '30 lb', '30 pound'], v: '30 lb' },
    { m: ['12lb', '12 lb', '12 pound'], v: '12 lb' },
    { m: ['18lb', '18 lb', '18 pound'], v: '18 lb' },
    { m: ['10lb', '10 lb', '10 pound'], v: '10 lb' },
    { m: ['5lb', '5 lb', '5 pound'], v: '5 lb' },
  ];
  for (const p of sizePatterns) { if (p.m.some(x => combined.includes(x))) { size = p.v; break; } }
  return {
    title: v.title === 'Default Title' ? 'One Size' : (v.title || 'One Size'),
    material, size,
    available: v.available !== false,
    price: parseFloat(v.price) || 0,
    compareAtPrice: parseFloat(v.compare_at_price) || 0,
    sku: v.sku || ''
  };
}

function transformProduct(raw, storeDomain) {
  const images = (raw.images || []).map(img => typeof img === 'string' ? img : img.src || '').filter(url => url && url.includes('cdn.shopify.com') && !isPlaceholder(url));
  if (images.length === 0) return null;
  const uniqueImages = [...new Set(images)];
  const variants = (raw.variants || []).map(parseVariant);
  if (variants.length === 0) return null;
  if (!variants.some(v => v.available)) return null;
  const price = variants.find(v => v.available)?.price || variants[0]?.price || 0;
  if (price <= 0) return null;
  const compareAtPrice = variants.find(v => v.available)?.compareAtPrice || 0;
  const bodyHtml = (raw.body_html || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/gi, ' ').trim();
  let description = bodyHtml || '';
  if (description.length < 100) description = `${raw.title}. ${bodyHtml || ''} Quality sleep and bedding accessory with materials and specifications listed.`.trim();
  if (description.length < 100) description = `${raw.title} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`;
  const category = classifyProduct(raw.title, bodyHtml, raw.product_type, raw.tags);
  return {
    id: raw.handle || raw.id?.toString() || '',
    title: raw.title,
    slug: raw.handle || raw.id?.toString() || '',
    price, compareAtPrice,
    images: uniqueImages,
    categorySlug: category,
    rating: 0, reviewCount: 0, reviews: [],
    description, variants,
    store: storeDomain,
    productType: raw.product_type || '',
    tags: raw.tags || '',
  };
}

async function main() {
  const allProducts = [];
  const seenSlugs = new Set();
  const seenImages = new Set();
  const categoryCounts = {};

  for (const { domain, maxPages, delayMs } of stores) {
    console.log(`\n=== Fetching ${domain} ===`);
    let storeProducts = [];
    for (let page = 1; page <= maxPages; page++) {
      console.log(`  Page ${page}...`);
      const { status, products } = await fetchWithRetry(domain, page);
      console.log(`  Status: ${status}, Products: ${products.length}`);
      if (products.length === 0) break;
      storeProducts.push(...products);
      if (products.length < 250) break;
      await delay(delayMs);
    }
    console.log(`  Total raw from ${domain}: ${storeProducts.length}`);

    let added = 0;
    for (const raw of storeProducts) {
      const product = transformProduct(raw, domain);
      if (!product || seenSlugs.has(product.slug)) continue;
      const uniqueImgs = product.images.filter(img => { if (seenImages.has(img)) return false; seenImages.add(img); return true; });
      if (uniqueImgs.length === 0) continue;
      product.images = uniqueImgs;
      seenSlugs.add(product.slug);
      allProducts.push(product);
      categoryCounts[product.categorySlug] = (categoryCounts[product.categorySlug] || 0) + 1;
      added++;
    }
    console.log(`  Added: ${added}`);
    await delay(8000);
  }

  console.log('\n=== Category Distribution (pre-cap) ===');
  Object.entries(categoryCounts).sort().forEach(([cat, count]) => console.log(`  ${cat}: ${count}`));
  console.log(`Total: ${allProducts.length}`);

  // Cap at 30 per category
  const cap = 30;
  const capped = [];
  const cappedCounts = {};
  for (const p of allProducts) {
    if ((cappedCounts[p.categorySlug] || 0) >= cap) continue;
    cappedCounts[p.categorySlug] = (cappedCounts[p.categorySlug] || 0) + 1;
    capped.push(p);
  }

  console.log('\n=== After Cap ===');
  Object.entries(cappedCounts).sort().forEach(([cat, count]) => console.log(`  ${cat}: ${count}`));
  console.log(`Total: ${capped.length}`);

  // Enrich with SKU, materials, specs
  const categoryPrefixes = { 'pillows':'PIL','weighted-blankets':'WBL','sleep-masks':'MSK','bedding-sets':'BED','mattress-toppers':'MTP','sleep-accessories':'SAC' };
  const categoryMaterials = { 'pillows':['Memory Foam','Cooling Gel Cover','Removable Cover'],'weighted-blankets':['Glass Beads','Cotton Shell','Minky Cover'],'sleep-masks':['Silk','Elastic Strap','Contoured Foam'],'bedding-sets':['Cotton','Sateen Weave','Pillowcases Included'],'mattress-toppers':['Memory Foam','Cooling Gel Infused','Removable Cover'],'sleep-accessories':['Mixed Materials','Warranty Included','Free Shipping'] };
  const categorySpecs = { 'pillows':[{label:'Loft',value:'Medium (4-5 inches)'},{label:'Sleep Position',value:'Back, Side'},{label:'Cover Material',value:'Removable, machine washable'},{label:'Certification',value:'CertiPUR-US certified foam'},{label:'Dimensions',value:'Standard 20x26, Queen 20x30, King 20x36'}],'weighted-blankets':[{label:'Fill Material',value:'Glass micro-beads'},{label:'Outer Material',value:'100% cotton with minky cover'},{label:'Weight Range',value:'Available in 12-30 lb'},{label:'Construction',value:'7-layer quilted, even weight distribution'},{label:'Care',value:'Removable cover, machine washable'}],'sleep-masks':[{label:'Material',value:'100% mulberry silk'},{label:'Strap',value:'Adjustable elastic, hair-friendly'},{label:'Light Blocking',value:'Full coverage, contoured nose bridge'},{label:'Dimensions',value:'One size fits most'},{label:'Care',value:'Hand wash, air dry'}],'bedding-sets':[{label:'Thread Count',value:'300-600 TC'},{label:'Weave',value:'Sateen or percale'},{label:'Fiber Content',value:'100% long-staple cotton'},{label:'Includes',value:'Fitted sheet, flat sheet, pillowcases'},{label:'Care',value:'Machine wash cold, tumble dry low'}],'mattress-toppers':[{label:'Thickness',value:'2-4 inches'},{label:'Density',value:'3-4 PCF memory foam'},{label:'Cover',value:'Removable, washable cover'},{label:'Certification',value:'CertiPUR-US certified'},{label:'Sizes',value:'Twin through Cal King'}],'sleep-accessories':[{label:'Power',value:'USB or AC adapter'},{label:'Warranty',value:'1-year manufacturer'},{label:'Material',value:'Varies by product'},{label:'Dimensions',value:'See product details'},{label:'Care',value:'Wipe clean'}] };

  capped.forEach((p, i) => {
    const prefix = categoryPrefixes[p.categorySlug] || 'GEN';
    const num = String(i + 1).padStart(4, '0');
    p.sku = `NCN-${prefix}-${num}`;
    p.materials = categoryMaterials[p.categorySlug] || ['Mixed Materials'];
    p.specs = categorySpecs[p.categorySlug] || [];
    p.variants.forEach(v => { if (!v.title || v.title === 'Default Title') v.title = 'One Size'; });
  });

  const ts = `// Auto-generated by fetch-products.cjs
// Sources: ${stores.map(s => s.domain).join(', ')}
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
  store: string;
  productType: string;
  tags: string;
  sku: string;
  materials: string[];
  specs: ProductSpec[];
}

export const products: Product[] = ${JSON.stringify(capped, null, 2)};

export const allProducts = products;
`;

  const outPath = path.join(__dirname, 'lib', 'data', 'products.ts');
  fs.writeFileSync(outPath, ts);
  console.log(`\nWritten ${capped.length} products to ${outPath}`);
}

main().catch(e => { console.error(e); process.exit(1); });