const https = require('https');
const fs = require('fs');
const path = require('path');

// Amazon search scraper — fetches product listings by keyword
// Extracts: ASIN, title, price, image URL, rating

const searchQueries = {
  'pillows': ['memory foam pillow', 'cooling gel pillow', 'down alternative pillow', 'body pillow sleep', 'cervical neck pillow'],
  'weighted-blankets': ['weighted blanket 15lb', 'weighted blanket 20lb', 'gravity blanket', 'weighted blanket cooling', 'weighted blanket king'],
  'sleep-masks': ['silk sleep mask', 'contoured sleep mask', 'eye mask sleep', '3d sleep mask', 'sleep mask silk'],
  'bedding-sets': ['cotton sheet set queen', 'sateen sheet set', 'bedding set king', 'duvet cover set', 'bamboo sheets queen'],
  'mattress-toppers': ['memory foam mattress topper', 'latex mattress topper', 'cooling mattress topper', 'mattress pad queen', 'gel mattress topper'],
  'sleep-accessories': ['white noise sound machine', 'aromatherapy diffuser sleep', 'body pillow', 'bed frame platform', 'mattress protector waterproof'],
};

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

function fetchHtml(url) {
  return new Promise((resolve) => {
    const req = https.get(url, {
      timeout: 15000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept-Encoding': 'identity',
        'Connection': 'keep-alive',
      }
    }, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => resolve({ status: res.statusCode, html: d }));
    });
    req.on('error', e => resolve({ status: 0, html: '' }));
    req.on('timeout', () => { req.destroy(); resolve({ status: 0, html: '' }); });
  });
}

function extractProducts(html) {
  const products = [];
  
  // Method 1: Extract from data-component-type="s-search-result" divs
  const cardRegex = /data-component-type="s-search-result"[^>]*data-asin="([A-Z0-9]{10})"[^>]*>([\s\S]*?)(?=data-component-type="s-search-result"|$)/g;
  let match;
  while ((match = cardRegex.exec(html)) !== null) {
    const asin = match[1];
    const cardHtml = match[2];
    
    // Extract title
    let title = '';
    const titleMatch = cardHtml.match(/<h2[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/);
    if (titleMatch) {
      title = titleMatch[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
    }
    if (!title || title.length < 5) continue;
    
    // Extract image URL
    let imageUrl = '';
    const imgMatch = cardHtml.match(/<img[^>]*src="(https:\/\/[^"]*m\.media-amazon\.com[^"]*)"/);
    if (imgMatch) {
      imageUrl = imgMatch[1].split('"')[0];
    }
    if (!imageUrl) {
      const imgMatch2 = cardHtml.match(/src="(https:\/\/[^"]*images[^"]*ssl-images-amazon[^"]*)"/);
      if (imgMatch2) imageUrl = imgMatch2[1];
    }
    if (!imageUrl) continue;
    
    // Extract price
    let price = 0;
    const priceMatch = cardHtml.match(/\$(\d+\.?\d*)/);
    if (priceMatch) {
      price = parseFloat(priceMatch[1]);
    }
    if (price <= 0) continue;
    
    // Extract rating
    let rating = 0;
    const ratingMatch = cardHtml.match(/(\d\.\d)\s*out of\s*5\s*stars/);
    if (ratingMatch) {
      rating = parseFloat(ratingMatch[1]);
    }
    
    products.push({
      asin,
      title,
      price,
      imageUrl,
      rating,
    });
  }
  
  // Method 2: fallback regex if Method 1 finds nothing
  if (products.length === 0) {
    const asinRegex = /data-asin="([A-Z0-9]{10})"/g;
    const asins = [];
    let m;
    while ((m = asinRegex.exec(html)) !== null) {
      asins.push(m[1]);
    }
    
    const imgRegex = /<img[^>]*src="(https:\/\/[^"]*m\.media-amazon\.com[^"]*\/[^"]*\.[^"]*)"/g;
    const imgs = [];
    while ((m = imgRegex.exec(html)) !== null) {
      imgs.push(m[1]);
    }
    
    const titleRegex = /<span class="a-size-base-plus[^"]*">([\s\S]*?)<\/span>/g;
    const titles = [];
    while ((m = titleRegex.exec(html)) !== null) {
      titles.push(m[1].replace(/<[^>]+>/g, '').trim());
    }
    
    const priceRegex = /class="a-price"[^>]*>[\s\S]*?<span class="a-offscreen">\$(\d+\.?\d*)/g;
    const prices = [];
    while ((m = priceRegex.exec(html)) !== null) {
      prices.push(parseFloat(m[1]));
    }
    
    const count = Math.min(asins.length, imgs.length, titles.length, prices.length);
    for (let i = 0; i < count; i++) {
      if (titles[i] && titles[i].length > 5 && prices[i] > 0 && imgs[i]) {
        products.push({
          asin: asins[i],
          title: titles[i],
          price: prices[i],
          imageUrl: imgs[i],
          rating: 0,
        });
      }
    }
  }
  
  return products;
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
  let material = 'Standard';
  let size = 'Standard';
  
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
  else if (t.includes('15lb') || t.includes('15 lb') || t.includes('15 pound')) size = '15 lb';
  else if (t.includes('20lb') || t.includes('20 lb') || t.includes('20 pound')) size = '20 lb';
  else if (t.includes('12lb') || t.includes('12 lb')) size = '12 lb';
  else if (t.includes('small')) size = 'Small';
  else if (t.includes('medium')) size = 'Medium';
  else if (t.includes('large')) size = 'Large';
  
  return { title: 'One Size', material, size, available: true };
}

async function main() {
  const allProducts = [];
  const seenAsins = new Set();
  const usedImages = new Set();
  
  for (const [category, queries] of Object.entries(searchQueries)) {
    console.log(`\n=== ${category} ===`);
    
    for (const query of queries) {
      console.log(`  Searching: ${query}`);
      const url = `https://www.amazon.com/s?k=${encodeURIComponent(query)}&page=1`;
      const { status, html } = await fetchHtml(url);
      
      if (status !== 200 || !html) {
        console.log(`    Status: ${status}, skipping`);
        await delay(5000);
        continue;
      }
      
      const extracted = extractProducts(html);
      console.log(`    Found ${extracted.length} products`);
      
      let added = 0;
      for (const p of extracted) {
        if (seenAsins.has(p.asin)) continue;
        if (usedImages.has(p.imageUrl)) continue;
        
        seenAsins.add(p.asin);
        usedImages.add(p.imageUrl);
        
        const variant = parseVariantFromTitle(p.title);
        const productCategory = classify(p.title);
        
        let description = `${p.title}. Quality sleep and bedding accessory designed for comfort and restful sleep. Materials and specifications listed on every product page.`;
        
        allProducts.push({
          id: p.asin,
          title: p.title,
          slug: p.asin,
          price: p.price,
          compareAtPrice: 0,
          images: [p.imageUrl],
          categorySlug: productCategory,
          rating: p.rating,
          reviewCount: 0,
          reviews: [],
          description,
          variants: [variant],
        });
        added++;
      }
      console.log(`    Added: ${added}`);
      await delay(8000); // 8s between searches
    }
  }
  
  console.log(`\n=== Total scraped: ${allProducts.length} products ===`);
  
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
  
  // Merge: keep existing puffy products + add Amazon products
  const mergedSlugs = new Set(existingProducts.map(p => p.slug));
  const mergedImgs = new Set(existingProducts.flatMap(p => p.images));
  
  for (const p of allProducts) {
    if (!mergedSlugs.has(p.slug) && !p.images.some(i => mergedImgs.has(i))) {
      p.images.forEach(i => mergedImgs.add(i));
      mergedSlugs.add(p.slug);
      existingProducts.push(p);
    }
  }
  
  console.log(`Merged total: ${existingProducts.length} products`);
  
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
  
  // Category distribution
  const cats = {};
  capped.forEach(p => { cats[p.categorySlug] = (cats[p.categorySlug] || 0) + 1; });
  console.log('\nCategory distribution:');
  Object.entries(cats).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));
  console.log(`Total: ${capped.length}`);
  
  // Print sample
  console.log('\n=== SAMPLE (3 per category) ===');
  Object.keys(cats).sort().forEach(cat => {
    console.log(`\n--- ${cat} (${cats[cat]}) ---`);
    capped.filter(p => p.categorySlug === cat).slice(0, 3).forEach(p => {
      console.log(`  ${p.title.substring(0,55)} | $${p.price} | ${p.images[0]?.substring(0, 65)}`);
    });
  });
  
  // Write
  const ts = `// Auto-generated by fetch-amazon.cjs
// Sources: puffy.com (Shopify), amazon.com (scraped)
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
  console.log(`\nWritten ${capped.length} products to ${existingPath}`);
}

main().catch(e => { console.error(e); process.exit(1); });