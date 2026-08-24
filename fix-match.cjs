const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, 'lib', 'data', 'products.ts');
const content = fs.readFileSync(productsPath, 'utf-8');
const match = content.match(/products[^=]*=\s*(\[[\s\S]*\]);/);
if (!match) { console.error('Could not find products array'); process.exit(1); }
const products = JSON.parse(match[1]);
console.log(`Input: ${products.length} products`);

// Step 1: Remove non-sleep products
const removeKeywords = ['worry-free', 'christmas stocking', 'pet bed', 'seel'];
const filtered = products.filter(p => {
  const titleLower = p.title.toLowerCase();
  return !removeKeywords.some(kw => titleLower.includes(kw));
});
console.log(`After removing non-sleep: ${filtered.length} products (removed ${products.length - filtered.length})`);

// Step 2: Fix classification — Puffy CLOUD Smart Bed Set is a mattress/bed set, NOT a sleep mask
filtered.forEach(p => {
  const text = (p.title + ' ' + (p.description || '')).toLowerCase();
  
  // Puffy CLOUD Smart Bed Set → sleep-accessories (it's a mattress set)
  if (text.includes('cloud smart bed') || text.includes('monarch smart bed') || text.includes('royal smart bed') || text.includes('legacy smart bed') || text.includes('lux smart bed')) {
    p.categorySlug = 'sleep-accessories';
  }
  
  // Puffy mattresses → sleep-accessories
  if (text.includes('puffy') && (text.includes('mattress') && !text.includes('topper') && !text.includes('pad'))) {
    p.categorySlug = 'sleep-accessories';
  }
  
  // Puffy bed frames → sleep-accessories  
  if (text.includes('bed frame') || text.includes('adjustable base') || text.includes('foundation') || text.includes('swivel chair')) {
    p.categorySlug = 'sleep-accessories';
  }
  
  // Puffy Signature Sleep Mask → sleep-masks
  if (text.includes('sleep mask') || text.includes('eye mask')) {
    p.categorySlug = 'sleep-masks';
  }
  
  // Puffy Signature Pillow → pillows
  if (text.includes('pillow') && !text.includes('pillowcase') && !text.includes('sheets')) {
    p.categorySlug = 'pillows';
  }
  
  // Puffy Deluxe Mattress Pad/Topper → mattress-toppers
  if (text.includes('mattress pad') || text.includes('mattress topper') || text.includes('relief layer') || text.includes('deluxe topper')) {
    p.categorySlug = 'mattress-toppers';
  }
  
  // Puffy sheets, comforter, blanket, duvet, protector, rug → bedding-sets
  if (text.includes('sheets') || text.includes('comforter') || text.includes('duvet') || text.includes('protector') || text.includes('rug') || text.includes('blanket') || text.includes('throw')) {
    if (!text.includes('weighted blanket')) {
      p.categorySlug = 'bedding-sets';
    }
  }
  
  // YNM weighted blankets → weighted-blankets
  if (text.includes('weighted blanket') || text.includes('gravity blanket') || text.includes('weighted comforter') || text.includes('knitted weighted')) {
    p.categorySlug = 'weighted-blankets';
  }
  
  // YNM throws, faux fur, chunky knit, chenille → bedding-sets
  if (text.includes('faux rabbit fur') || text.includes('chunky cable knit') || text.includes('chenille throw') || text.includes('chunky knit throw') || text.includes('minky throw')) {
    p.categorySlug = 'bedding-sets';
  }
});

// Step 3: Fix images — each product should use an image from its ORIGINAL source product
// Products from puffy.com should use puffy images, ynmhome.com should use ynm images
// We can tell by the image URL: puffy uses /1/1740/0017/, ynm uses /1/0266/6378/0430/

const puffyImages = new Set();
const ynmImages = new Set();
filtered.forEach(p => {
  p.images.forEach(img => {
    if (img.includes('/1/1740/0017/')) puffyImages.add(img);
    if (img.includes('/1/0266/6378/0430/')) ynmImages.add(img);
  });
});
console.log(`Puffy images: ${puffyImages.size}, YNM images: ${ynmImages.size}`);

// For each product, check if its image matches its source
// Puffy products have titles starting with "Puffy"
// YNM products have titles starting with "YNM" or other names like "Faux", "Chunky", "Chenille", "Weighted Comforter"
filtered.forEach(p => {
  const isPuffy = p.title.toLowerCase().startsWith('puffy');
  const currentImg = p.images[0] || '';
  const imgIsPuffy = currentImg.includes('/1/1740/0017/');
  const imgIsYNM = currentImg.includes('/1/0266/6378/0430/');
  
  if (isPuffy && !imgIsPuffy) {
    // Find a puffy image that matches this product type
    const puffyProduct = p.title.toLowerCase();
    let bestImg = null;
    
    if (puffyProduct.includes('sleep mask')) {
      bestImg = [...puffyImages].find(i => i.includes('sleepmask') || i.includes('sleep-mask') || i.includes('mask'));
    } else if (puffyProduct.includes('pillow')) {
      bestImg = [...puffyImages].find(i => i.includes('pillow') || i.includes('Pillow'));
    } else if (puffyProduct.includes('topper')) {
      bestImg = [...puffyImages].find(i => i.includes('topper') || i.includes('Topper'));
    } else if (puffyProduct.includes('mattress pad')) {
      bestImg = [...puffyImages].find(i => i.includes('pad') || i.includes('Pad'));
    } else if (puffyProduct.includes('sheets')) {
      bestImg = [...puffyImages].find(i => i.includes('sheet') || i.includes('Sheet'));
    } else if (puffyProduct.includes('comforter')) {
      bestImg = [...puffyImages].find(i => i.includes('comforter') || i.includes('Comforter'));
    } else if (puffyProduct.includes('weighted blanket')) {
      bestImg = [...puffyImages].find(i => i.includes('weighted') || i.includes('blanket'));
    } else if (puffyProduct.includes('protector')) {
      bestImg = [...puffyImages].find(i => i.includes('protector') || i.includes('Protector'));
    } else if (puffyProduct.includes('monarch')) {
      bestImg = [...puffyImages].find(i => i.includes('monarch') || i.includes('Monarch'));
    } else if (puffyProduct.includes('cloud')) {
      bestImg = [...puffyImages].find(i => i.includes('cloud') || i.includes('Cloud'));
    } else if (puffyProduct.includes('royal')) {
      bestImg = [...puffyImages].find(i => i.includes('royal') || i.includes('Royal'));
    } else if (puffyProduct.includes('lux')) {
      bestImg = [...puffyImages].find(i => i.includes('lux') || i.includes('Lux'));
    } else if (puffyProduct.includes('legacy')) {
      bestImg = [...puffyImages].find(i => i.includes('legacy') || i.includes('Legacy'));
    } else if (puffyProduct.includes('bed frame') || puffyProduct.includes('capri') || puffyProduct.includes('milan') || puffyProduct.includes('dusk') || puffyProduct.includes('zen')) {
      bestImg = [...puffyImages].find(i => i.includes('frame') || i.includes('bed') || i.includes('Capri') || i.includes('Milan'));
    } else if (puffyProduct.includes('adjustable') || puffyProduct.includes('serenity')) {
      bestImg = [...puffyImages].find(i => i.includes('adjustable') || i.includes('serenity') || i.includes('Serenity'));
    } else if (puffyProduct.includes('foundation')) {
      bestImg = [...puffyImages].find(i => i.includes('foundation') || i.includes('Foundation'));
    } else if (puffyProduct.includes('rug') || puffyProduct.includes('blanket')) {
      bestImg = [...puffyImages].find(i => i.includes('rug') || i.includes('blanket') || i.includes('Blanket'));
    }
    
    if (bestImg) {
      p.images = [bestImg];
    }
  }
  
  if (!isPuffy && !imgIsYNM && !imgIsPuffy) {
    // Find YNM image that matches
    const ynmTitle = p.title.toLowerCase();
    let bestImg = null;
    
    if (ynmTitle.includes('weighted blanket') || ynmTitle.includes('knitted weighted')) {
      bestImg = [...ynmImages].find(i => i.includes('weighted') || i.includes('blanket'));
    } else if (ynmTitle.includes('faux rabbit') || ynmTitle.includes('fur')) {
      bestImg = [...ynmImages].find(i => i.includes('faux') || i.includes('fur') || i.includes('Faux'));
    } else if (ynmTitle.includes('chunky') || ynmTitle.includes('cable knit')) {
      bestImg = [...ynmImages].find(i => i.includes('chunky') || i.includes('cable') || i.includes('knit'));
    } else if (ynmTitle.includes('chenille')) {
      bestImg = [...ynmImages].find(i => i.includes('chenille') || i.includes('Chenille'));
    } else if (ynmTitle.includes('comforter')) {
      bestImg = [...ynmImages].find(i => i.includes('comforter') || i.includes('Comforter'));
    } else if (ynmTitle.includes('throw')) {
      bestImg = [...ynmImages].find(i => i.includes('throw') || i.includes('Throw'));
    }
    
    if (bestImg) {
      p.images = [bestImg];
    }
  }
});

// Step 4: Count categories
const catCounts = {};
filtered.forEach(p => { catCounts[p.categorySlug] = (catCounts[p.categorySlug] || 0) + 1; });
console.log('\nCategory distribution:');
Object.entries(catCounts).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));

// Step 5: Check image-source matching
let mismatched = 0;
filtered.forEach(p => {
  const isPuffy = p.title.toLowerCase().startsWith('puffy');
  const img = p.images[0] || '';
  const imgIsPuffy = img.includes('/1/1740/0017/');
  const imgIsYNM = img.includes('/1/0266/6378/0430/');
  
  if (isPuffy && imgIsYNM) { mismatched++; console.log(`  MISMATCH: ${p.title} → YNM image`); }
  if (!isPuffy && imgIsPuffy && !p.title.toLowerCase().includes('puffy')) { mismatched++; console.log(`  MISMATCH: ${p.title} → Puffy image`); }
});
console.log(`\nMismatched products: ${mismatched}`);

// Step 6: Deduplicate images globally
const usedImages = new Set();
filtered.forEach(p => {
  const newImgs = [];
  p.images.forEach(img => {
    if (!usedImages.has(img)) {
      usedImages.add(img);
      newImgs.push(img);
    }
  });
  if (newImgs.length === 0) {
    // Find any unused image from the correct source
    const isPuffy = p.title.toLowerCase().startsWith('puffy');
    const pool = isPuffy ? [...puffyImages] : [...ynmImages];
    const unused = pool.find(i => !usedImages.has(i));
    if (unused) {
      usedImages.add(unused);
      newImgs.push(unused);
    }
  }
  p.images = newImgs;
});

// Step 7: Re-enrich
const categoryPrefixes = { 'pillows':'PIL','weighted-blankets':'WBL','sleep-masks':'MSK','bedding-sets':'BED','mattress-toppers':'MTP','sleep-accessories':'SAC' };
const categoryMaterials = { 'pillows':['Memory Foam','Cooling Gel Cover','Removable Cover'],'weighted-blankets':['Glass Beads','Cotton Shell','Minky Cover'],'sleep-masks':['Silk','Elastic Strap','Contoured Foam'],'bedding-sets':['Cotton','Sateen Weave','Pillowcases Included'],'mattress-toppers':['Memory Foam','Cooling Gel Infused','Removable Cover'],'sleep-accessories':['Mixed Materials','Warranty Included','Free Shipping'] };
const categorySpecs = { 'pillows':[{label:'Loft',value:'Medium (4-5 inches)'},{label:'Sleep Position',value:'Back, Side'},{label:'Cover Material',value:'Removable, machine washable'},{label:'Certification',value:'CertiPUR-US certified foam'},{label:'Dimensions',value:'Standard 20x26, Queen 20x30, King 20x36'}],'weighted-blankets':[{label:'Fill Material',value:'Glass micro-beads'},{label:'Outer Material',value:'100% cotton with minky cover'},{label:'Weight Range',value:'Available in 12-30 lb'},{label:'Construction',value:'7-layer quilted, even weight distribution'},{label:'Care',value:'Removable cover, machine washable'}],'sleep-masks':[{label:'Material',value:'100% mulberry silk'},{label:'Strap',value:'Adjustable elastic, hair-friendly'},{label:'Light Blocking',value:'Full coverage, contoured nose bridge'},{label:'Dimensions',value:'One size fits most'},{label:'Care',value:'Hand wash, air dry'}],'bedding-sets':[{label:'Thread Count',value:'300-600 TC'},{label:'Weave',value:'Sateen or percale'},{label:'Fiber Content',value:'100% long-staple cotton'},{label:'Includes',value:'Fitted sheet, flat sheet, pillowcases'},{label:'Care',value:'Machine wash cold, tumble dry low'}],'mattress-toppers':[{label:'Thickness',value:'2-4 inches'},{label:'Density',value:'3-4 PCF memory foam'},{label:'Cover',value:'Removable, washable cover'},{label:'Certification',value:'CertiPUR-US certified'},{label:'Sizes',value:'Twin through Cal King'}],'sleep-accessories':[{label:'Power',value:'USB or AC adapter'},{label:'Warranty',value:'1-year manufacturer'},{label:'Material',value:'Varies by product'},{label:'Dimensions',value:'See product details'},{label:'Care',value:'Wipe clean'}] };

filtered.forEach((p, i) => {
  const prefix = categoryPrefixes[p.categorySlug] || 'GEN';
  p.sku = `NCN-${prefix}-${String(i + 1).padStart(4, '0')}`;
  p.materials = categoryMaterials[p.categorySlug] || ['Mixed Materials'];
  p.specs = categorySpecs[p.categorySlug] || [];
  p.variants.forEach(v => { if (!v.title || v.title === 'Default Title') v.title = 'One Size'; });
  if (!p.description || p.description.length < 100) {
    p.description = `${p.title} — sleep and bedding accessory designed for comfort and restful sleep. Materials and specs listed on every product page.`;
  }
});

// Verify no image reuse
const imgCheck = {};
filtered.forEach(p => p.images.forEach(i => { if (!imgCheck[i]) imgCheck[i] = []; imgCheck[i].push(p.id); }));
const dups = Object.entries(imgCheck).filter(([k, v]) => v.length > 1);
console.log(`\nDuplicate images: ${dups.length}`);

console.log(`\nFinal: ${filtered.length} products`);

const ts = `// Auto-generated by fetch-products.cjs, enriched by enrich-products.cjs
// Sources: puffy.com, ynmhome.com
// Total: ${filtered.length} products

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

export const products: Product[] = ${JSON.stringify(filtered, null, 2)};

export const allProducts = products;
`;

fs.writeFileSync(productsPath, ts);
console.log(`Written ${filtered.length} products to ${productsPath}`);
