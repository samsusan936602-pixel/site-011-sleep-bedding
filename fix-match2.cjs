const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, 'lib', 'data', 'products.ts');
const content = fs.readFileSync(productsPath, 'utf-8');
const match = content.match(/products[^=]*=\s*(\[[\s\S]*\]);/);
const products = JSON.parse(match[1]);
console.log(`Input: ${products.length} products`);

// === Step 1: Collect ALL images by source ===
const puffyImgs = new Set();
const ynmImgs = new Set();
products.forEach(p => p.images.forEach(i => {
  if (i.includes('/1/1740/0017/')) puffyImgs.add(i);
  if (i.includes('/1/0266/6378/0430/')) ynmImgs.add(i);
}));
console.log(`Puffy images: ${puffyImgs.size}, YNM images: ${ynmImgs.size}`);

// === Step 2: Build image keyword index for matching ===
const puffyByKeyword = {};
[...puffyImgs].forEach(img => {
  const lower = img.toLowerCase();
  const keywords = [];
  if (lower.includes('sleepmask') || lower.includes('sleep-mask') || lower.includes('sleep_mask')) keywords.push('sleep-mask');
  if (lower.includes('pillow')) keywords.push('pillow');
  if (lower.includes('topper')) keywords.push('topper');
  if (lower.includes('mattresspad') || lower.includes('mattress-pad') || lower.includes('mattress_pad')) keywords.push('mattress-pad');
  if (lower.includes('sheet') || lower.includes('sheets')) keywords.push('sheets');
  if (lower.includes('comforter')) keywords.push('comforter');
  if (lower.includes('weighted') || lower.includes('blanket')) keywords.push('weighted-blanket');
  if (lower.includes('protector')) keywords.push('protector');
  if (lower.includes('monarch')) keywords.push('monarch');
  if (lower.includes('cloud')) keywords.push('cloud');
  if (lower.includes('royal')) keywords.push('royal');
  if (lower.includes('lux')) keywords.push('lux');
  if (lower.includes('legacy')) keywords.push('legacy');
  if (lower.includes('capri') || lower.includes('milan') || lower.includes('dusk') || lower.includes('zen')) keywords.push('bed-frame');
  if (lower.includes('serenity') || lower.includes('adjustable')) keywords.push('adjustable');
  if (lower.includes('foundation')) keywords.push('foundation');
  if (lower.includes('rug')) keywords.push('rug');
  if (lower.includes('blanket') && !lower.includes('weighted')) keywords.push('blanket');
  keywords.forEach(kw => {
    if (!puffyByKeyword[kw]) puffyByKeyword[kw] = [];
    puffyByKeyword[kw].push(img);
  });
});

const ynmByKeyword = {};
[...ynmImgs].forEach(img => {
  const lower = img.toLowerCase();
  const keywords = [];
  if (lower.includes('weighted') || lower.includes('blanket')) keywords.push('weighted-blanket');
  if (lower.includes('faux') || lower.includes('rabbit') || lower.includes('fur')) keywords.push('faux-fur');
  if (lower.includes('chunky') || lower.includes('cable') || lower.includes('knit')) keywords.push('chunky-knit');
  if (lower.includes('chenille')) keywords.push('chenille');
  if (lower.includes('comforter')) keywords.push('comforter');
  if (lower.includes('throw')) keywords.push('throw');
  if (lower.includes('minky')) keywords.push('minky');
  if (lower.includes('cooling')) keywords.push('cooling');
  if (lower.includes('bamboo')) keywords.push('bamboo');
  if (lower.includes('cotton')) keywords.push('cotton');
  if (lower.includes('knitted')) keywords.push('knitted');
  if (lower.includes('duvet')) keywords.push('duvet');
  keywords.forEach(kw => {
    if (!ynmByKeyword[kw]) ynmByKeyword[kw] = [];
    ynmByKeyword[kw].push(img);
  });
});

// === Step 3: Assign correct images ===
const usedImages = new Set();

products.forEach(p => {
  const title = p.title.toLowerCase();
  const isPuffy = title.startsWith('puffy');
  let bestImg = null;

  if (isPuffy) {
    // Match by product type
    if (title.includes('sleep mask')) {
      bestImg = (puffyByKeyword['sleep-mask'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('topper')) {
      bestImg = (puffyByKeyword['topper'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('mattress pad')) {
      bestImg = (puffyByKeyword['mattress-pad'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('pillow')) {
      bestImg = (puffyByKeyword['pillow'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('sheets')) {
      bestImg = (puffyByKeyword['sheets'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('comforter')) {
      bestImg = (puffyByKeyword['comforter'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('weighted blanket')) {
      bestImg = (puffyByKeyword['weighted-blanket'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('protector')) {
      bestImg = (puffyByKeyword['protector'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('monarch')) {
      bestImg = (puffyByKeyword['monarch'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('cloud')) {
      bestImg = (puffyByKeyword['cloud'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('royal')) {
      bestImg = (puffyByKeyword['royal'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('lux')) {
      bestImg = (puffyByKeyword['lux'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('legacy')) {
      bestImg = (puffyByKeyword['legacy'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('capri') || title.includes('milan') || title.includes('dusk') || title.includes('zen') || title.includes('bed frame')) {
      bestImg = (puffyByKeyword['bed-frame'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('serenity') || title.includes('adjustable')) {
      bestImg = (puffyByKeyword['adjustable'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('foundation')) {
      bestImg = (puffyByKeyword['foundation'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('rug')) {
      bestImg = (puffyByKeyword['rug'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('blanket')) {
      bestImg = (puffyByKeyword['blanket'] || []).find(i => !usedImages.has(i));
    }

    // Fallback: any unused puffy image
    if (!bestImg) {
      bestImg = [...puffyImgs].find(i => !usedImages.has(i));
    }
  } else {
    // YNM product
    if (title.includes('weighted blanket') || title.includes('knitted weighted')) {
      bestImg = (ynmByKeyword['weighted-blanket'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('faux rabbit') || title.includes('fur')) {
      bestImg = (ynmByKeyword['faux-fur'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('chunky') || title.includes('cable knit')) {
      bestImg = (ynmByKeyword['chunky-knit'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('chenille')) {
      bestImg = (ynmByKeyword['chenille'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('comforter')) {
      bestImg = (ynmByKeyword['comforter'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('throw')) {
      bestImg = (ynmByKeyword['throw'] || []).find(i => !usedImages.has(i));
    } else if (title.includes('minky')) {
      bestImg = (ynmByKeyword['minky'] || []).find(i => !usedImages.has(i));
    }

    // Fallback: any unused YNM image
    if (!bestImg) {
      bestImg = [...ynmImgs].find(i => !usedImages.has(i));
    }
  }

  if (bestImg) {
    usedImages.add(bestImg);
    p.images = [bestImg];
  }
});

// === Step 4: Verify ===
let mismatched = 0;
products.forEach(p => {
  const isPuffy = p.title.toLowerCase().startsWith('puffy');
  const img = p.images[0] || '';
  const imgIsPuffy = img.includes('/1/1740/0017/');
  const imgIsYNM = img.includes('/1/0266/6378/0430/');

  if (isPuffy && imgIsYNM) { mismatched++; console.log(`  MISMATCH: ${p.title} → YNM image`); }
  if (!isPuffy && imgIsPuffy) { mismatched++; console.log(`  MISMATCH: ${p.title} → Puffy image`); }

  // Check keyword match
  const lowerTitle = p.title.toLowerCase();
  const lowerImg = img.toLowerCase();
  if (isPuffy) {
    if (lowerTitle.includes('sleep mask') && !lowerImg.includes('sleepmask')) { mismatched++; console.log(`  KEYWORD MISMATCH: ${p.title} → ${img.substring(0, 80)}`); }
    if (lowerTitle.includes('pillow') && !lowerImg.includes('pillow')) { mismatched++; console.log(`  KEYWORD MISMATCH: ${p.title} → ${img.substring(0, 80)}`); }
    if (lowerTitle.includes('topper') && !lowerImg.includes('topper')) { mismatched++; console.log(`  KEYWORD MISMATCH: ${p.title} → ${img.substring(0, 80)}`); }
  }
});
console.log(`\nMismatched: ${mismatched}`);

// Check image dedup
const imgCheck = {};
products.forEach(p => p.images.forEach(i => { if (!imgCheck[i]) imgCheck[i] = []; imgCheck[i].push(p.id); }));
const dups = Object.entries(imgCheck).filter(([k, v]) => v.length > 1);
console.log(`Duplicate images: ${dups.length}`);

// Category counts
const cats = {};
products.forEach(p => { cats[p.categorySlug] = (cats[p.categorySlug] || 0) + 1; });
console.log('\nCategory distribution:');
Object.entries(cats).sort().forEach(([k,v]) => console.log(`  ${k}: ${v}`));
console.log(`Total: ${products.length}`);

// === Step 5: Print sample for verification ===
console.log('\n=== SAMPLE VERIFICATION ===');
Object.keys(cats).forEach(cat => {
  console.log(`\n--- ${cat} ---`);
  products.filter(p => p.categorySlug === cat).slice(0, 3).forEach(p => {
    const img = p.images[0] || 'NONE';
    const imgMatch = img.toLowerCase();
    let matchStatus = '???';
    const title = p.title.toLowerCase();
    if (title.includes('sleep mask') && imgMatch.includes('sleepmask')) matchStatus = 'OK';
    else if (title.includes('pillow') && imgMatch.includes('pillow')) matchStatus = 'OK';
    else if (title.includes('topper') && imgMatch.includes('topper')) matchStatus = 'OK';
    else if (title.includes('mattress pad') && (imgMatch.includes('mattresspad') || imgMatch.includes('mattress-pad'))) matchStatus = 'OK';
    else if (title.includes('weighted blanket') && (imgMatch.includes('weighted') || imgMatch.includes('blanket'))) matchStatus = 'OK';
    else if (title.includes('sheets') && imgMatch.includes('sheet')) matchStatus = 'OK';
    else if (title.includes('comforter') && imgMatch.includes('comforter')) matchStatus = 'OK';
    else if (title.includes('throw') && (imgMatch.includes('throw') || imgMatch.includes('fur') || imgMatch.includes('knit') || imgMatch.includes('chenille'))) matchStatus = 'OK';
    else if (title.includes('monarch') && imgMatch.includes('monarch')) matchStatus = 'OK';
    else if (title.includes('cloud') && imgMatch.includes('cloud')) matchStatus = 'OK';
    else if (title.includes('royal') && imgMatch.includes('royal')) matchStatus = 'OK';
    else if (title.includes('lux') && imgMatch.includes('lux')) matchStatus = 'OK';
    else if (title.includes('legacy') && imgMatch.includes('legacy')) matchStatus = 'OK';
    console.log(`  [${matchStatus}] ${p.title} | $${p.price} | ${img.substring(0, 90)}`);
  });
});

// Write back
const ts = `// Auto-generated by fetch-products.cjs, enriched by enrich-products.cjs
// Sources: puffy.com, ynmhome.com
// Total: ${products.length} products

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

export const products: Product[] = ${JSON.stringify(products, null, 2)};

export const allProducts = products;
`;

fs.writeFileSync(productsPath, ts);
console.log(`\nWritten ${products.length} products`);
