const https = require('https');
const fs = require('fs');
const path = require('path');

// AliExpress scraper — searches AliExpress for sleep/bedding products
// Uses the public search API endpoint

const searchQueries = {
  'pillows': ['memory foam pillow', 'cooling pillow', 'cervical pillow', 'body pillow', 'latex pillow'],
  'weighted-blankets': ['weighted blanket', 'gravity blanket', 'weighted blanket 20lb', 'cooling weighted blanket'],
  'sleep-masks': ['silk sleep mask', '3d sleep mask', 'contoured eye mask', 'sleep mask bluetooth'],
  'bedding-sets': ['cotton sheet set', 'bedding set queen', 'duvet cover', 'bamboo bed sheets', 'sateen sheets'],
  'mattress-toppers': ['memory foam mattress topper', 'cooling mattress topper', 'latex mattress topper', 'mattress pad'],
  'sleep-accessories': ['white noise machine', 'aromatherapy diffuser', 'bed frame platform', 'body pillow', 'sleep tracker'],
};

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

function fetchJson(url) {
  return new Promise((resolve) => {
    const req = https.get(url, {
      timeout: 15000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json, text/plain, */*',
        'Accept-Language': 'en-US,en;q=0.9',
        'Referer': 'https://www.aliexpress.com/',
      }
    }, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        try { resolve({ status: res.statusCode, data: JSON.parse(d) }); }
        catch(e) { resolve({ status: res.statusCode, data: null }); }
      });
    });
    req.on('error', () => resolve({ status: 0, data: null }));
    req.on('timeout', () => { req.destroy(); resolve({ status: 0, data: null }); });
  });
}

function classify(title) {
  const t = (title || '').toLowerCase();
  if (t.includes('sleep mask') || t.includes('eye mask')) return 'sleep-masks';
  if (t.includes('weighted blanket') || t.includes('gravity blanket')) return 'weighted-blankets';
  if (t.includes('mattress topper') || t.includes('mattress pad')) return 'mattress-toppers';
  if (t.includes('pillow') && !t.includes('pillowcase')) return 'pillows';
  if (t.includes('sheet') || t.includes('duvet') || t.includes('comforter') || t.includes('bedding') || t.includes('quilt') || t.includes('blanket') || t.includes('pillowcase')) return 'bedding-sets';
  return 'sleep-accessories';
}

function parseVariantFromTitle(title) {
  const t = (title || '').toLowerCase();
  let material = 'Standard', size = 'Standard';
  if (t.includes('silk') || t.includes('mulberry')) material = 'Silk';
  else if (t.includes('memory foam') || t.includes('foam')) material = 'Memory Foam';
  else if (t.includes('down alternative')) material = 'Down Alternative';
  else if (t.includes('down')) material = 'Down';
  else if (t.includes('latex')) material = 'Latex';
  else if (t.includes('cotton') || t.includes('organic cotton')) material = 'Cotton';
  else if (t.includes('bamboo')) material = 'Bamboo';
  else if (t.includes('microfiber')) material = 'Microfiber';
  else if (t.includes('linen') || t.includes('flax')) material = 'Linen';
  else if (t.includes('satin')) material = 'Satin';
  else if (t.includes('cooling gel') || t.includes('gel')) material = 'Cooling Gel';
  else if (t.includes('weighted') || t.includes('glass beads')) material = 'Glass Beads';
  else if (t.includes('velvet')) material = 'Velvet';
  else if (t.includes('chenille')) material = 'Chenille';
  else if (t.includes('faux fur') || t.includes('fur')) material = 'Faux Fur';
  else if (t.includes('minky')) material = 'Minky';
  if (t.includes('cal king') || t.includes('california king')) size = 'Cal King';
  else if (t.includes('king')) size = 'King';
  else if (t.includes('queen')) size = 'Queen';
  else if (t.includes('full') || t.includes('double')) size = 'Full';
  else if (t.includes('twin xl')) size = 'Twin XL';
  else if (t.includes('twin')) size = 'Twin';
  else if (t.includes('standard')) size = 'Standard';
  else if (t.includes('euro')) size = 'Euro';
  else if (t.includes('body')) size = 'Body';
  else if (t.includes('throw')) size = 'Throw';
  else if (t.includes('15lb') || t.includes('15 lb')) size = '15 lb';
  else if (t.includes('20lb') || t.includes('20 lb')) size = '20 lb';
  else if (t.includes('12lb') || t.includes('12 lb')) size = '12 lb';
  return { title: 'One Size', material, size, available: true, price: 0, compareAtPrice: 0, sku: '' };
}

async function searchAliExpress(query) {
  // Try the search API
  const url = `https://www.aliexpress.com/wholesale?SearchText=${encodeURIComponent(query)}&page=1`;
  
  return new Promise((resolve) => {
    const req = https.get(url, {
      timeout: 15000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      }
    }, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => resolve({ status: res.statusCode, html: d }));
    });
    req.on('error', () => resolve({ status: 0, html: '' }));
    req.on('timeout', () => { req.destroy(); resolve({ status: 0, html: '' }); });
  });
}

function extractFromAliExpressHtml(html) {
  const products = [];
  
  // Look for product data in the page — AliExpress embeds JSON in script tags
  // Try to find window.runParams or similar JSON data
  const jsonMatch = html.match(/window\.runParams\s*=\s*({[\s\S]*?});/);
  if (jsonMatch) {
    try {
      const data = JSON.parse(jsonMatch[1]);
      const items = data?.mods?.listItems?.content || [];
      for (const item of items) {
        const title = item.title || '';
        const price = parseFloat(item.price?.minPrice || item.price || 0);
        const img = item.image?.imgUrl || '';
        const productId = String(item.productId || item.product_id || '');
        if (!title || price <= 0 || !img) continue;
        const imageUrl = img.startsWith('//') ? 'https:' + img : img;
        if (!imageUrl.includes('ae-pic') && !imageUrl.includes('alicdn')) continue;
        products.push({ productId, title, price, imageUrl, rating: parseFloat(item.starRating || 0) });
      }
      if (products.length > 0) return products;
    } catch(e) {}
  }
  
  // Fallback: regex extract from HTML
  const titleRegex = /"title":"([^"]{10,120})"/g;
  const priceRegex = /"minPrice":"?(\d+\.?\d*)"?/g;
  const imgRegex = /"imgUrl":"(https?:\/\/[^"]*alicdn[^"]*)"/g;
  
  const titles = [], prices = [], imgs = [];
  let m;
  while ((m = titleRegex.exec(html)) !== null) titles.push(m[1].replace(/\\u0026/g, '&'));
  while ((m = priceRegex.exec(html)) !== null) prices.push(parseFloat(m[1]));
  while ((m = imgRegex.exec(html)) !== null) imgs.push(m[1]);
  
  const count = Math.min(titles.length, prices.length, imgs.length);
  for (let i = 0; i < count; i++) {
    if (titles[i] && titles[i].length > 5 && prices[i] > 0) {
      products.push({
        productId: `ae-${i}-${Date.now()}`,
        title: titles[i],
        price: prices[i],
        imageUrl: imgs[i],
        rating: 0,
      });
    }
  }
  
  return products;
}

async function main() {
  const allScraped = [];
  const seenIds = new Set();
  
  for (const [category, queries] of Object.entries(searchQueries)) {
    console.log(`\n=== ${category} ===`);
    
    for (const query of queries) {
      console.log(`  Searching: ${query}`);
      const { status, html } = await searchAliExpress(query);
      
      if (status !== 200 || !html) {
        console.log(`    Status: ${status}, skipping`);
        await delay(5000);
        continue;
      }
      
      const extracted = extractFromAliExpressHtml(html);
      console.log(`    Found ${extracted.length} products`);
      
      for (const p of extracted) {
        if (seenIds.has(p.productId)) continue;
        seenIds.add(p.productId);
        const cat = classify(p.title);
        if (cat !== category) continue; // only keep products that match the search category
        
        const variant = parseVariantFromTitle(p.title);
        allScraped.push({
          id: 'ae-' + p.productId,
          title: p.title,
          slug: 'ae-' + p.productId,
          price: p.price,
          compareAtPrice: 0,
          images: [p.imageUrl],
          categorySlug: cat,
          rating: p.rating || 0,
          reviewCount: 0,
          reviews: [],
          description: `${p.title}. Quality sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`,
          variants: [variant],
        });
      }
      await delay(5000);
    }
  }
  
  console.log(`\n=== Total scraped from AliExpress: ${allScraped.length} products ===`);
  
  // Merge with existing puffy.com products
  const existingPath = path.join(__dirname, 'lib', 'data', 'products.ts');
  let existingProducts = [];
  if (fs.existsSync(existingPath)) {
    const content = fs.readFileSync(existingPath, 'utf-8');
    const match = content.match(/products[^=]*=\s*(\[[\s\S]*\]);/);
    if (match) {
      existingProducts = JSON.parse(match[1]);
      console.log(`Existing products: ${existingProducts.length}`);
    }
  }
  
  // Deduplicate images across all
  const usedImages = new Set(existingProducts.flatMap(p => p.images));
  const mergedSlugs = new Set(existingProducts.map(p => p.slug));
  
  for (const p of allScraped) {
    if (mergedSlugs.has(p.slug)) continue;
    if (p.images.some(i => usedImages.has(i))) continue;
    p.images.forEach(i => usedImages.add(i));
    mergedSlugs.add(p.slug);
    existingProducts.push(p);
  }
  
  // Cap at 30 per category
  const capped = [];
  const capCounts = {};
  for (const p of existingProducts) {
    if ((capCounts[p.categorySlug] || 0) >= 30) continue;
    capCounts[p.categorySlug] = (capCounts[p.categorySlug] || 0) + 1;
    capped.push(p);
  }
  
  // Enrich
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
  
  const cats = {};
  capped.forEach(p => { cats[p.categorySlug] = (cats[p.categorySlug] || 0) + 1; });
  console.log('\nCategory distribution:');
  Object.entries(cats).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));
  console.log(`Total: ${capped.length}`);
  
  console.log('\n=== SAMPLE (3 per category) ===');
  Object.keys(cats).sort().forEach(cat => {
    console.log(`\n--- ${cat} (${cats[cat]}) ---`);
    capped.filter(p => p.categorySlug === cat).slice(0, 3).forEach(p => {
      console.log(`  ${p.title.substring(0,55)} | $${p.price} | ${p.images[0]?.substring(0, 65)}`);
    });
  });
  
  const ts = `// Auto-generated by fetch-aliexpress.cjs + fetch-amazon.cjs
// Sources: puffy.com (Shopify), aliexpress.com (scraped)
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
  
  fs.writeFileSync(existingPath, ts);
  console.log(`\nWritten ${capped.length} products`);
}

main().catch(e => { console.error(e); process.exit(1); });