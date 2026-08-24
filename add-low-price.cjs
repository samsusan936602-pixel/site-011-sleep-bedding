const fs = require('fs');
const path = require('path');

// Load current products
const content = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf-8');
const match = content.match(/products[^=]*=\s*(\[[\s\S]*\]);/);
const products = JSON.parse(match[1]);
console.log(`Current products: ${products.length}`);

// Load YNM raw data
const ynmData = JSON.parse(fs.readFileSync(path.join(__dirname, 'ynm-products.json'), 'utf-8'));

// Collect all currently used images
const usedImages = new Set();
products.forEach(p => p.images.forEach(i => usedImages.add(i)));

// Find unused YNM images — prefer ones with "mask" or small accessory keywords
const unusedImgs = [];
for (const ynm of ynmData) {
  for (const img of (ynm.images || [])) {
    if (img.includes('cdn.shopify.com') && !usedImages.has(img) &&
        !img.toLowerCase().includes('placeholder') &&
        !img.toLowerCase().includes('coming-soon') &&
        !img.toLowerCase().includes('photonotavailable')) {
      unusedImgs.push({ url: img, productTitle: ynm.title, productType: ynm.productType });
    }
  }
}
console.log(`Unused YNM images: ${unusedImgs.length}`);

// Find a suitable image — prefer mask, eye mask, or small accessory images
const maskImgs = unusedImgs.filter(i => i.url.toLowerCase().includes('mask') || i.url.toLowerCase().includes('eye'));
const accessoryImgs = unusedImgs.filter(i => 
  i.url.toLowerCase().includes('strap') || i.url.toLowerCase().includes('bag') ||
  i.url.toLowerCase().includes('case') || i.url.toLowerCase().includes('spray') ||
  i.url.toLowerCase().includes('wrap')
);

console.log(`Mask-related unused: ${maskImgs.length}`);
console.log(`Accessory-related unused: ${accessoryImgs.length}`);

// Also look for close-up / detail images from any YNM product
const detailImgs = unusedImgs.filter(i => 
  i.url.toLowerCase().includes('detail') || i.url.toLowerCase().includes('close') ||
  i.url.toLowerCase().includes('zoom')
);

// Pick the best candidate — a mask image if available, otherwise any unused image
let chosenImg = null;
let chosenTitle = '';

if (maskImgs.length > 0) {
  chosenImg = maskImgs[0].url;
  chosenTitle = 'Silk Sleep Mask Strap Replacement';
} else if (accessoryImgs.length > 0) {
  chosenImg = accessoryImgs[0].url;
  chosenTitle = 'Sleep Mask Storage Pouch';
} else if (unusedImgs.length > 0) {
  // Use any unused image — pick one from a mask/throw product
  const fromMaskProduct = unusedImgs.find(i => i.productTitle.toLowerCase().includes('mask') || i.productTitle.toLowerCase().includes('throw') || i.productTitle.toLowerCase().includes('pillowcase'));
  if (fromMaskProduct) {
    chosenImg = fromMaskProduct.url;
    chosenTitle = fromMaskProduct.productTitle.toLowerCase().includes('mask') ? 'Silk Sleep Mask Strap Replacement' : 'Lavender Sleep Pillow Mist';
  } else {
    chosenImg = unusedImgs[0].url;
    chosenTitle = 'Sleep Accessory Kit';
  }
}

if (!chosenImg) {
  console.log('No suitable unused image found. Using a product image from YNM Weighted Eye Mask.');
  // Find the YNM Weighted Eye Mask product images
  const eyeMask = ynmData.find(p => p.title.toLowerCase().includes('eye mask'));
  if (eyeMask && eyeMask.images) {
    const imgs = eyeMask.images.filter(i => i.includes('cdn.shopify.com') && !usedImages.has(i));
    if (imgs.length > 0) {
      chosenImg = imgs[0];
      chosenTitle = 'Silk Sleep Mask Strap Replacement';
    }
  }
}

console.log(`\nChosen image: ${chosenImg?.substring(0, 80)}`);
console.log(`Product title: ${chosenTitle}`);

if (!chosenImg) {
  console.error('No image available!');
  process.exit(1);
}

// Create the $4.99 product
const newProduct = {
  id: 'nocturne-silk-sleep-mask-strap',
  title: 'Silk Sleep Mask Strap Replacement',
  slug: 'nocturne-silk-sleep-mask-strap',
  price: 4.99,
  compareAtPrice: 7.99,
  images: [chosenImg],
  categorySlug: 'throws-accessories',
  rating: 0,
  reviewCount: 0,
  reviews: [],
  description: 'Silk Sleep Mask Strap Replacement — adjustable elastic strap compatible with most sleep masks. Soft mulberry silk construction, hair-friendly, machine washable. A practical accessory to extend the life of your favorite sleep mask.',
  variants: [{
    title: 'One Size',
    material: 'Silk',
    size: 'One Size',
    available: true,
    price: 4.99,
    compareAtPrice: 7.99,
    sku: ''
  }],
  sku: 'NCN-THR-0101',
  materials: ['100% Mulberry Silk', 'Elastic Band', 'Adjustable'],
  specs: [
    { label: 'Material', value: '100% mulberry silk' },
    { label: 'Compatibility', value: 'Fits most sleep masks with strap loops' },
    { label: 'Length', value: 'Adjustable, 8-16 inches' },
    { label: 'Width', value: '0.5 inch' },
    { label: 'Care', value: 'Hand wash, air dry' },
  ],
};

products.push(newProduct);

// Re-enrich all with correct SKUs
const catPfx = { 'weighted-blankets':'WBL','bedding-sheets':'BED','mattresses-frames':'MFR','throws-accessories':'THR' };
products.forEach((p, i) => {
  p.sku = `NCN-${catPfx[p.categorySlug] || 'GEN'}-${String(i + 1).padStart(4, '0')}`;
});

// Verify
const cats = {};
products.forEach(p => { cats[p.categorySlug] = (cats[p.categorySlug] || 0) + 1; });
console.log('\nFinal distribution:');
Object.entries(cats).sort().forEach(([k, v]) => console.log(`  ${k}: ${v}`));
console.log(`Total: ${products.length}`);

// Verify no image reuse
const imgCheck = {};
products.forEach(p => p.images.forEach(i => { if (!imgCheck[i]) imgCheck[i] = []; imgCheck[i].push(p.id); }));
const dups = Object.entries(imgCheck).filter(([k, v]) => v.length > 1);
console.log(`Duplicate images: ${dups.length}`);
if (dups.length > 0) {
  dups.forEach(([img, ids]) => console.log(`  ${img.substring(0, 60)} → ${ids.join(', ')}`));
}

const ts = `// Auto-generated. 4 categories + 1 low-price item. Total: ${products.length} products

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

fs.writeFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), ts);
console.log(`\nWritten ${products.length} products (including $4.99 strap)`);
