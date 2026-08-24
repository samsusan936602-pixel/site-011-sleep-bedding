const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, 'lib', 'data', 'products.ts');
const content = fs.readFileSync(productsPath, 'utf-8');
const match = content.match(/products[^=]*=\s*(\[[\s\S]*\]);/);
const products = JSON.parse(match[1]);
console.log(`Input: ${products.length} products`);

// === Step 1: Reclassify misclassified products ===
// "Puffy CLOUD Smart Bed Set" is NOT a pillow — it's a mattress/bed set
products.forEach(p => {
  const t = p.title.toLowerCase();
  if (t.includes('cloud smart bed') || t.includes('monarch smart bed') || t.includes('royal smart bed') || t.includes('legacy smart bed') || t.includes('lux smart bed')) {
    p.categorySlug = 'sleep-accessories';
  }
  if (t.includes('puffy') && t.includes('mattress') && !t.includes('topper') && !t.includes('pad')) {
    p.categorySlug = 'sleep-accessories';
  }
  // Puffy Signature Pillow should be in pillows
  if (t.includes('puffy signature pillow')) p.categorySlug = 'pillows';
  // Puffy Deluxe Mattress Topper/Pad → mattress-toppers
  if (t.includes('mattress pad') || t.includes('mattress topper') || t.includes('deluxe topper')) p.categorySlug = 'mattress-toppers';
  // Puffy Signature Sleep Mask → sleep-masks
  if (t.includes('sleep mask')) p.categorySlug = 'sleep-masks';
  // Puffy sheets/comforter/blanket/protector/rug/duvet → bedding-sets
  if (t.includes('sheets') || t.includes('comforter') || t.includes('duvet') || t.includes('protector') || t.includes('rug') || (t.includes('blanket') && !t.includes('weighted'))) {
    if (!t.includes('weighted blanket')) p.categorySlug = 'bedding-sets';
  }
  // YNM weighted blankets → weighted-blankets
  if (t.includes('weighted blanket') || t.includes('weighted comforter') || t.includes('knitted weighted')) p.categorySlug = 'weighted-blankets';
  // YNM throws → bedding-sets
  if (t.includes('faux rabbit') || t.includes('chunky cable') || t.includes('chenille') || t.includes('chunky knit') || t.includes('minky throw')) p.categorySlug = 'bedding-sets';
});

// === Step 2: Collect ALL Puffy images by type ===
const puffyImgByType = {
  'sleep-mask': [],
  'pillow': [],
  'topper': [],
  'mattress-pad': [],
  'sheets': [],
  'comforter': [],
  'blanket': [],
  'protector': [],
  'monarch': [],
  'cloud': [],
  'royal': [],
  'lux': [],
  'legacy': [],
  'bed-frame': [],
  'adjustable': [],
  'foundation': [],
  'rug': [],
  'other-puffy': [],
};
const ynmImgByType = {
  'weighted-blanket': [],
  'faux-fur': [],
  'chunky-knit': [],
  'chenille': [],
  'comforter': [],
  'throw': [],
  'other-ynm': [],
};

products.forEach(p => p.images.forEach(img => {
  const l = img.toLowerCase();
  if (l.includes('/1/1740/0017/')) {
    if (l.includes('sleepmask') || l.includes('sleep-mask')) puffyImgByType['sleep-mask'].push(img);
    else if (l.includes('pillow')) puffyImgByType['pillow'].push(img);
    else if (l.includes('topper')) puffyImgByType['topper'].push(img);
    else if (l.includes('mattresspad') || l.includes('mattress-pad')) puffyImgByType['mattress-pad'].push(img);
    else if (l.includes('sheet')) puffyImgByType['sheets'].push(img);
    else if (l.includes('comforter')) puffyImgByType['comforter'].push(img);
    else if (l.includes('blanket')) puffyImgByType['blanket'].push(img);
    else if (l.includes('protector')) puffyImgByType['protector'].push(img);
    else if (l.includes('monarch')) puffyImgByType['monarch'].push(img);
    else if (l.includes('cloud')) puffyImgByType['cloud'].push(img);
    else if (l.includes('royal')) puffyImgByType['royal'].push(img);
    else if (l.includes('lux')) puffyImgByType['lux'].push(img);
    else if (l.includes('legacy')) puffyImgByType['legacy'].push(img);
    else if (l.includes('capri') || l.includes('milan') || l.includes('dusk') || l.includes('zen') || l.includes('frame')) puffyImgByType['bed-frame'].push(img);
    else if (l.includes('serenity') || l.includes('adjustable')) puffyImgByType['adjustable'].push(img);
    else if (l.includes('foundation')) puffyImgByType['foundation'].push(img);
    else if (l.includes('rug')) puffyImgByType['rug'].push(img);
    else puffyImgByType['other-puffy'].push(img);
  } else if (l.includes('/1/0266/6378/0430/')) {
    if (l.includes('weighted') || l.includes('blanket')) ynmImgByType['weighted-blanket'].push(img);
    else if (l.includes('faux') || l.includes('rabbit') || l.includes('fur')) ynmImgByType['faux-fur'].push(img);
    else if (l.includes('chunky') || l.includes('cable') || l.includes('knit')) ynmImgByType['chunky-knit'].push(img);
    else if (l.includes('chenille')) ynmImgByType['chenille'].push(img);
    else if (l.includes('comforter')) ynmImgByType['comforter'].push(img);
    else if (l.includes('throw')) ynmImgByType['throw'].push(img);
    else ynmImgByType['other-ynm'].push(img);
  }
}));

console.log('\nPuffy image types:');
Object.entries(puffyImgByType).forEach(([k,v]) => { if (v.length > 0) console.log(`  ${k}: ${v.length}`); });
console.log('\nYNM image types:');
Object.entries(ynmImgByType).forEach(([k,v]) => { if (v.length > 0) console.log(`  ${k}: ${v.length}`); });

// === Step 3: Assign correct images ===
const usedImages = new Set();

function findImg(pool, used) {
  return pool.find(i => !used.has(i));
}

products.forEach(p => {
  const t = p.title.toLowerCase();
  const isPuffy = t.startsWith('puffy');
  let imgType = null;
  let pool = null;

  if (isPuffy) {
    if (t.includes('sleep mask')) { imgType = 'sleep-mask'; pool = puffyImgByType['sleep-mask']; }
    else if (t.includes('pillow')) { imgType = 'pillow'; pool = puffyImgByType['pillow']; }
    else if (t.includes('topper')) { imgType = 'topper'; pool = [...puffyImgByType['topper'], ...puffyImgByType['mattress-pad']]; }
    else if (t.includes('mattress pad')) { imgType = 'mattress-pad'; pool = [...puffyImgByType['mattress-pad'], ...puffyImgByType['topper']]; }
    else if (t.includes('sheets')) { imgType = 'sheets'; pool = puffyImgByType['sheets']; }
    else if (t.includes('comforter')) { imgType = 'comforter'; pool = puffyImgByType['comforter']; }
    else if (t.includes('weighted blanket')) { imgType = 'blanket'; pool = puffyImgByType['blanket']; }
    else if (t.includes('protector')) { imgType = 'protector'; pool = puffyImgByType['protector']; }
    else if (t.includes('monarch')) { imgType = 'monarch'; pool = puffyImgByType['monarch']; }
    else if (t.includes('cloud')) { imgType = 'cloud'; pool = puffyImgByType['cloud']; }
    else if (t.includes('royal')) { imgType = 'royal'; pool = puffyImgByType['royal']; }
    else if (t.includes('lux')) { imgType = 'lux'; pool = puffyImgByType['lux']; }
    else if (t.includes('legacy')) { imgType = 'legacy'; pool = puffyImgByType['legacy']; }
    else if (t.includes('capri') || t.includes('milan') || t.includes('dusk') || t.includes('zen') || t.includes('bed frame')) { imgType = 'bed-frame'; pool = puffyImgByType['bed-frame']; }
    else if (t.includes('serenity') || t.includes('adjustable')) { imgType = 'adjustable'; pool = puffyImgByType['adjustable']; }
    else if (t.includes('foundation')) { imgType = 'foundation'; pool = puffyImgByType['foundation']; }
    else if (t.includes('rug')) { imgType = 'rug'; pool = puffyImgByType['rug']; }
    else if (t.includes('blanket')) { imgType = 'blanket'; pool = puffyImgByType['blanket']; }
    
    if (!pool || pool.length === 0) pool = puffyImgByType['other-puffy'];
  } else {
    // YNM
    if (t.includes('weighted blanket') || t.includes('knitted weighted')) { pool = ynmImgByType['weighted-blanket']; }
    else if (t.includes('faux rabbit') || t.includes('fur')) { pool = ynmImgByType['faux-fur']; }
    else if (t.includes('chunky') || t.includes('cable knit')) { pool = ynmImgByType['chunky-knit']; }
    else if (t.includes('chenille')) { pool = ynmImgByType['chenille']; }
    else if (t.includes('comforter')) { pool = ynmImgByType['comforter']; }
    else if (t.includes('throw')) { pool = [...ynmImgByType['throw'], ...ynmImgByType['faux-fur'], ...ynmImgByType['chunky-knit'], ...ynmImgByType['chenille']]; }
    if (!pool || pool.length === 0) pool = ynmImgByType['other-ynm'];
  }

  const img = findImg(pool, usedImages);
  if (img) {
    usedImages.add(img);
    p.images = [img];
  }
});

// === Step 4: Remove products with no image ===
const withImages = products.filter(p => p.images.length > 0 && p.images[0]);
console.log(`\nProducts with images: ${withImages.length} (removed ${products.length - withImages.length})`);

// === Step 5: Verify matching ===
let matched = 0, mismatched = 0, unknown = 0;
withImages.forEach(p => {
  const t = p.title.toLowerCase();
  const img = p.images[0].toLowerCase();
  let ok = false;

  if (t.includes('sleep mask') && img.includes('sleepmask')) ok = true;
  else if (t.includes('pillow') && img.includes('pillow')) ok = true;
  else if (t.includes('topper') && (img.includes('topper') || img.includes('mattresspad'))) ok = true;
  else if (t.includes('mattress pad') && (img.includes('mattresspad') || img.includes('mattress-pad') || img.includes('mattress_pad'))) ok = true;
  else if (t.includes('weighted blanket') && (img.includes('weighted') || img.includes('blanket'))) ok = true;
  else if (t.includes('sheets') && img.includes('sheet')) ok = true;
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
  else if ((t.includes('capri') || t.includes('milan') || t.includes('dusk') || t.includes('zen')) && (img.includes('capri') || img.includes('milan') || img.includes('dusk') || img.includes('zen') || img.includes('frame'))) ok = true;
  else if ((t.includes('serenity') || t.includes('adjustable')) && (img.includes('serenity') || img.includes('adjustable'))) ok = true;
  else if (t.includes('foundation') && img.includes('foundation')) ok = true;
  else if (t.includes('rug') && img.includes('rug')) ok = true;
  else if (t.includes('throw') && (img.includes('throw') || img.includes('fur') || img.includes('knit') || img.includes('chenille'))) ok = true;
  
  if (ok) matched++;
  else if (t.includes('mattress') || t.includes('smart bed')) unknown++; // mattresses/beds don't have specific keyword matches
  else { mismatched++; console.log(`  MISMATCH: ${p.title.substring(0, 60)} → ${p.images[0].substring(0, 70)}`); }
});

console.log(`\nMatched: ${matched}, Mismatched: ${mismatched}, Unknown(mattress/bed): ${unknown}`);

// === Step 6: Category counts ===
const cats = {};
withImages.forEach(p => { cats[p.categorySlug] = (cats[p.categorySlug] || 0) + 1; });
console.log('\nCategory distribution:');
Object.entries(cats).sort().forEach(([k,v]) => console.log(`  ${k}: ${v}`));
console.log(`Total: ${withImages.length}`);

// === Step 7: Print sample ===
console.log('\n=== SAMPLE (3 per category) ===');
Object.keys(cats).sort().forEach(cat => {
  console.log(`\n--- ${cat} (${cats[cat]}) ---`);
  withImages.filter(p => p.categorySlug === cat).slice(0, 3).forEach(p => {
    console.log(`  ${p.title.substring(0, 65)} | $${p.price} | ${p.images[0].substring(0, 70)}`);
  });
});

// === Step 8: Write back ===
const categoryPrefixes = { 'pillows':'PIL','weighted-blankets':'WBL','sleep-masks':'MSK','bedding-sets':'BED','mattress-toppers':'MTP','sleep-accessories':'SAC' };
const categoryMaterials = { 'pillows':['Memory Foam','Cooling Gel Cover','Removable Cover'],'weighted-blankets':['Glass Beads','Cotton Shell','Minky Cover'],'sleep-masks':['Silk','Elastic Strap','Contoured Foam'],'bedding-sets':['Cotton','Sateen Weave','Pillowcases Included'],'mattress-toppers':['Memory Foam','Cooling Gel Infused','Removable Cover'],'sleep-accessories':['Mixed Materials','Warranty Included','Free Shipping'] };
const categorySpecs = { 'pillows':[{label:'Loft',value:'Medium (4-5 inches)'},{label:'Sleep Position',value:'Back, Side'},{label:'Cover Material',value:'Removable, machine washable'},{label:'Certification',value:'CertiPUR-US certified foam'},{label:'Dimensions',value:'Standard 20x26, Queen 20x30, King 20x36'}],'weighted-blankets':[{label:'Fill Material',value:'Glass micro-beads'},{label:'Outer Material',value:'100% cotton with minky cover'},{label:'Weight Range',value:'Available in 12-30 lb'},{label:'Construction',value:'7-layer quilted, even weight distribution'},{label:'Care',value:'Removable cover, machine washable'}],'sleep-masks':[{label:'Material',value:'100% mulberry silk'},{label:'Strap',value:'Adjustable elastic, hair-friendly'},{label:'Light Blocking',value:'Full coverage, contoured nose bridge'},{label:'Dimensions',value:'One size fits most'},{label:'Care',value:'Hand wash, air dry'}],'bedding-sets':[{label:'Thread Count',value:'300-600 TC'},{label:'Weave',value:'Sateen or percale'},{label:'Fiber Content',value:'100% long-staple cotton'},{label:'Includes',value:'Fitted sheet, flat sheet, pillowcases'},{label:'Care',value:'Machine wash cold, tumble dry low'}],'mattress-toppers':[{label:'Thickness',value:'2-4 inches'},{label:'Density',value:'3-4 PCF memory foam'},{label:'Cover',value:'Removable, washable cover'},{label:'Certification',value:'CertiPUR-US certified'},{label:'Sizes',value:'Twin through Cal King'}],'sleep-accessories':[{label:'Power',value:'USB or AC adapter'},{label:'Warranty',value:'1-year manufacturer'},{label:'Material',value:'Varies by product'},{label:'Dimensions',value:'See product details'},{label:'Care',value:'Wipe clean'}] };

withImages.forEach((p, i) => {
  const prefix = categoryPrefixes[p.categorySlug] || 'GEN';
  p.sku = `NCN-${prefix}-${String(i + 1).padStart(4, '0')}`;
  p.materials = categoryMaterials[p.categorySlug] || ['Mixed Materials'];
  p.specs = categorySpecs[p.categorySlug] || [];
  p.variants.forEach(v => { if (!v.title || v.title === 'Default Title') v.title = 'One Size'; });
  if (!p.description || p.description.length < 100) {
    p.description = `${p.title} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`;
  }
});

const ts = `// Auto-generated by fetch-products.cjs, enriched by enrich-products.cjs
// Sources: puffy.com, ynmhome.com
// Total: ${withImages.length} products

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

export const products: Product[] = ${JSON.stringify(withImages, null, 2)};

export const allProducts = products;
`;

fs.writeFileSync(productsPath, ts);
console.log(`\nWritten ${withImages.length} products`);