const https = require('https');
const fs = require('fs');
const path = require('path');

function isPlaceholder(url) {
  const l = (url || '').toLowerCase();
  return l.includes('placeholder') || l.includes('coming-soon') || l.includes('photonotavailable') || l.includes('no-image');
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

async function fetchWithRetry(store, page, retries = 5, baseDelay = 30000) {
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
    if (result.status === 200 && result.products.length > 0) return result.products;
    if (attempt < retries - 1) {
      console.log(`  ${store} page ${page}: retry ${attempt + 1}/${retries}, wait ${baseDelay * (attempt + 1) / 1000}s...`);
      await delay(baseDelay * (attempt + 1));
    }
  }
  return [];
}

function classify(title, body, productType, tags) {
  const t = ((title || '') + ' ' + (body || '') + ' ' + (productType || '') + ' ' + (tags || '')).toLowerCase();
  if (t.includes('worry-free') || t.includes('seel') || t.includes('christmas stocking') || t.includes('pet bed')) return null;
  if (t.includes('sleep mask') || t.includes('eye mask')) return 'sleep-masks';
  if (t.includes('mattress topper') || t.includes('mattress pad') || t.includes('deluxe topper') || t.includes('relief layer')) return 'mattress-toppers';
  if (t.includes('weighted blanket') || t.includes('gravity blanket') || t.includes('weighted comforter') || t.includes('knitted weighted')) return 'weighted-blankets';
  if ((t.includes('pillow') && !t.includes('pillowcase')) || t.includes('body pillow')) return 'pillows';
  if (t.includes('sheet') || t.includes('duvet') || t.includes('comforter') || t.includes('quilt') || t.includes('bedding') || t.includes('pillowcase') || t.includes('coverlet') || t.includes('throw') || t.includes('blanket') || t.includes('rug') || t.includes('protector')) return 'bedding-sets';
  if (t.includes('mattress') || t.includes('bed frame') || t.includes('adjustable') || t.includes('foundation') || t.includes('swivel') || t.includes('smart bed')) return 'sleep-accessories';
  return 'sleep-accessories';
}

function parseVariant(v) {
  const combined = `${(v.title||'').toLowerCase()} ${(v.option1||'').toLowerCase()} ${(v.option2||'').toLowerCase()}`;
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
    { m: ['knitted'], v: 'Knitted' },
  ];
  for (const p of matP) { if (p.m.some(x => combined.includes(x))) { material = p.v; break; } }
  const sizeP = [
    { m: ['cal king','california king'], v: 'Cal King' }, { m: ['king'], v: 'King' },
    { m: ['queen'], v: 'Queen' }, { m: ['full','double'], v: 'Full' },
    { m: ['twin xl'], v: 'Twin XL' }, { m: ['twin'], v: 'Twin' },
    { m: ['standard','std'], v: 'Standard' }, { m: ['euro'], v: 'Euro' },
    { m: ['small'], v: 'Small' }, { m: ['medium'], v: 'Medium' },
    { m: ['large'], v: 'Large' }, { m: ['extra small'], v: 'XS' },
    { m: ['throw'], v: 'Throw' }, { m: ['body'], v: 'Body' },
  ];
  for (const p of sizeP) { if (p.m.some(x => combined.includes(x))) { size = p.v; break; } }
  return {
    title: v.title === 'Default Title' ? 'One Size' : (v.title || 'One Size'),
    material, size, available: v.available !== false,
    price: parseFloat(v.price) || 0, compareAtPrice: parseFloat(v.compare_at_price) || 0,
    sku: v.sku || ''
  };
}

function transform(raw) {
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
  const category = classify(raw.title, bodyHtml, raw.product_type, raw.tags);
  if (!category) return null;
  return {
    id: raw.handle || raw.id?.toString() || '', title: raw.title,
    slug: raw.handle || raw.id?.toString() || '',
    price, compareAtPrice, images: uniqueImages, categorySlug: category,
    rating: 0, reviewCount: 0, reviews: [], description, variants,
  };
}

async function main() {
  // === 1. Fetch puffy.com (no variant splitting, keep all images) ===
  console.log('=== puffy.com ===');
  const puffyRaws = [];
  for (let page = 1; page <= 3; page++) {
    const products = await fetchWithRetry('puffy.com', page, 2, 5000);
    console.log(`  Page ${page}: ${products.length} products`);
    if (products.length === 0) break;
    puffyRaws.push(...products);
    if (products.length < 250) break;
    await delay(5000);
  }
  console.log(`  Total puffy raw: ${puffyRaws.length}`);

  // === 2. Wait 90s then retry ynmhome.com ===
  console.log('\nWaiting 90s before ynmhome.com...');
  await delay(90000);

  console.log('\n=== ynmhome.com ===');
  const ynmRaws = [];
  for (let page = 1; page <= 3; page++) {
    const products = await fetchWithRetry('ynmhome.com', page, 5, 45000);
    console.log(`  Page ${page}: ${products.length} products`);
    if (products.length === 0) break;
    ynmRaws.push(...products);
    if (products.length < 250) break;
    await delay(20000);
  }
  console.log(`  Total ynm raw: ${ynmRaws.length}`);

  // === 3. Transform — NO variant splitting, keep all original images per product ===
  const allProducts = [];
  const seenSlugs = new Set();
  const usedImages = new Set();

  for (const raw of [...puffyRaws, ...ynmRaws]) {
    const product = transform(raw);
    if (!product || seenSlugs.has(product.slug)) continue;

    // Deduplicate images globally — but keep ALL unique images per product
    const uniqueImgs = product.images.filter(img => !usedImages.has(img));
    if (uniqueImgs.length === 0) continue;
    uniqueImgs.forEach(i => usedImages.add(i));
    product.images = uniqueImgs;

    seenSlugs.add(product.slug);
    allProducts.push(product);
  }

  console.log(`\nTransformed (no variant split): ${allProducts.length} products`);

  // === 4. Category distribution ===
  const cats = {};
  allProducts.forEach(p => { cats[p.categorySlug] = (cats[p.categorySlug] || 0) + 1; });
  console.log('\nCategory distribution:');
  Object.entries(cats).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));

  // === 5. Cap at 30 per category ===
  const capped = [];
  const capCounts = {};
  for (const p of allProducts) {
    if ((capCounts[p.categorySlug] || 0) >= 30) continue;
    capCounts[p.categorySlug] = (capCounts[p.categorySlug] || 0) + 1;
    capped.push(p);
  }

  // === 6. Enrich ===
  const catPfx = { 'pillows':'PIL','weighted-blankets':'WBL','sleep-masks':'MSK','bedding-sets':'BED','mattress-toppers':'MTP','sleep-accessories':'SAC' };
  const catMat = { 'pillows':['Memory Foam','Cooling Gel Cover','Removable Cover'],'weighted-blankets':['Glass Beads','Cotton Shell','Minky Cover'],'sleep-masks':['Silk','Elastic Strap','Contoured Foam'],'bedding-sets':['Cotton','Sateen Weave','Pillowcases Included'],'mattress-toppers':['Memory Foam','Cooling Gel Infused','Removable Cover'],'sleep-accessories':['Mixed Materials','Warranty Included','Free Shipping'] };
  const catSpec = { 'pillows':[{label:'Loft',value:'Medium (4-5 inches)'},{label:'Sleep Position',value:'Back, Side'},{label:'Cover Material',value:'Removable, machine washable'},{label:'Certification',value:'CertiPUR-US certified foam'},{label:'Dimensions',value:'Standard 20x26, Queen 20x30, King 20x36'}],'weighted-blankets':[{label:'Fill Material',value:'Glass micro-beads'},{label:'Outer Material',value:'100% cotton with minky cover'},{label:'Weight Range',value:'Available in 12-30 lb'},{label:'Construction',value:'7-layer quilted, even weight distribution'},{label:'Care',value:'Removable cover, machine washable'}],'sleep-masks':[{label:'Material',value:'100% mulberry silk'},{label:'Strap',value:'Adjustable elastic, hair-friendly'},{label:'Light Blocking',value:'Full coverage, contoured nose bridge'},{label:'Dimensions',value:'One size fits most'},{label:'Care',value:'Hand wash, air dry'}],'bedding-sets':[{label:'Thread Count',value:'300-600 TC'},{label:'Weave',value:'Sateen or percale'},{label:'Fiber Content',value:'100% long-staple cotton'},{label:'Includes',value:'Fitted sheet, flat sheet, pillowcases'},{label:'Care',value:'Machine wash cold, tumble dry low'}],'mattress-toppers':[{label:'Thickness',value:'2-4 inches'},{label:'Density',value:'3-4 PCF memory foam'},{label:'Cover',value:'Removable, washable cover'},{label:'Certification',value:'CertiPUR-US certified'},{label:'Sizes',value:'Twin through Cal King'}],'sleep-accessories':[{label:'Power',value:'USB or AC adapter'},{label:'Warranty',value:'1-year manufacturer'},{label:'Material',value:'Varies by product'},{label:'Dimensions',value:'See product details'},{label:'Care',value:'Wipe clean'}] };

  capped.forEach((p, i) => {
    p.sku = `NCN-${catPfx[p.categorySlug] || 'GEN'}-${String(i + 1).padStart(4, '0')}`;
    p.materials = catMat[p.categorySlug] || ['Mixed Materials'];
    p.specs = catSpec[p.categorySlug] || [];
    p.variants.forEach(v => { if (!v.title || v.title === 'Default Title') v.title = 'One Size'; });
  });

  // === 7. Verify image match ===
  let matched = 0, mismatched = 0, unknown = 0;
  capped.forEach(p => {
    const t = p.title.toLowerCase();
    const img = (p.images[0] || '').toLowerCase();
    let ok = false;
    if (t.includes('sleep mask') && img.includes('sleepmask')) ok = true;
    else if (t.includes('pillow') && img.includes('pillow')) ok = true;
    else if (t.includes('topper') && (img.includes('topper') || img.includes('mattresspad'))) ok = true;
    else if (t.includes('mattress pad') && (img.includes('mattresspad') || img.includes('mattress-pad'))) ok = true;
    else if (t.includes('weighted blanket') && (img.includes('weighted') || img.includes('blanket'))) ok = true;
    else if (t.includes('sheet') && img.includes('sheet')) ok = true;
    else if (t.includes('comforter') && img.includes('comforter')) ok = true;
    else if (t.includes('protector') && img.includes('protector')) ok = true;
    else if ((t.includes('faux') || t.includes('fur')) && (img.includes('faux') || img.includes('fur'))) ok = true;
    else if ((t.includes('chunky') || t.includes('cable')) && (img.includes('chunky') || img.includes('cable') || img.includes('knit'))) ok = true;
    else if (t.includes('chenille') && img.includes('chenille')) ok = true;
    else if (t.includes('monarch') && img.includes('monarch')) ok = true;
    else if (t.includes('cloud') && img.includes('cloud')) ok = true;
    else if (t.includes('royal') && img.includes('royal')) ok = true;
    else if (t.includes('lux') && img.includes('lux')) ok = true;
    else if (t.includes('legacy') && img.includes('legacy')) ok = true;
    else if (t.includes('rug') && img.includes('rug')) ok = true;
    else if (t.includes('blanket') && img.includes('blanket')) ok = true;
    else if (t.includes('throw') && (img.includes('throw') || img.includes('fur') || img.includes('knit') || img.includes('chenille'))) ok = true;
    if (ok) matched++;
    else if (t.includes('mattress') || t.includes('smart bed') || t.includes('bed frame') || t.includes('adjustable') || t.includes('foundation')) unknown++;
    else { mismatched++; console.log(`  MISMATCH: ${p.title.substring(0,60)} → ${p.images[0]?.substring(0,70)}`); }
  });
  console.log(`\nImage match: ${matched} OK, ${mismatched} mismatched, ${unknown} unknown(mattress/bed)`);

  // === 8. Print sample ===
  console.log('\n=== SAMPLE (5 per category) ===');
  const finalCats = {};
  capped.forEach(p => { finalCats[p.categorySlug] = (finalCats[p.categorySlug] || 0) + 1; });
  Object.keys(finalCats).sort().forEach(cat => {
    console.log(`\n--- ${cat} (${finalCats[cat]}) ---`);
    capped.filter(p => p.categorySlug === cat).slice(0, 5).forEach(p => {
      console.log(`  ${p.title.substring(0,55)} | $${p.price} | ${p.images[0]?.substring(0, 65)}`);
    });
  });

  // Dedup check
  const imgCheck = {};
  capped.forEach(p => p.images.forEach(i => { if (!imgCheck[i]) imgCheck[i] = []; imgCheck[i].push(p.id); }));
  const dups = Object.entries(imgCheck).filter(([k, v]) => v.length > 1);
  console.log(`\nDuplicate images: ${dups.length}`);
  console.log(`Total: ${capped.length} products`);

  // === 9. Write ===
  const ts = `// Auto-generated by build-final.cjs
// Sources: puffy.com${ynmRaws.length > 0 ? ', ynmhome.com' : ''}
// No variant splitting — products keep all original images from Shopify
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
}

main().catch(e => { console.error(e); process.exit(1); });
