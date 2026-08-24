const fs = require('fs');
const path = 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd08a1faa001qM2zNBKl9i5yHF';

const raw = fs.readFileSync(path, 'utf-8');
const data = JSON.parse(raw);

const products = data.products || [];
console.log(`Total products: ${products.length}`);

let shopifyImageCount = 0;
let noImageCount = 0;
const categoryMap = {};

const results = products.map(p => {
  // Collect images - filter for cdn.shopify.com, exclude placeholders
  const allImages = [];
  if (Array.isArray(p.images)) {
    for (const img of p.images) {
      let src = '';
      if (typeof img === 'string') {
        src = img;
      } else if (img && typeof img.src === 'string') {
        src = img.src;
      }
      if (src) allImages.push(src);
    }
  }

  const shopifyImages = allImages.filter(src =>
    src.includes('cdn.shopify.com') &&
    !src.toLowerCase().match(/placeholder|coming-soon|photonotavailable|no-image/)
  );

  if (shopifyImages.length > 0) shopifyImageCount++;
  else noImageCount++;

  // Variants
  const variants = (p.variants || []).map(v => {
    const variantTitle = (v.title === 'Default Title' || !v.title) ? 'One Size' : v.title;
    const price = parseFloat(v.price) || 0;
    const available = v.available === true || v.available === 'true';

    // Combine text for material/size extraction
    const comboText = `${v.title || ''} ${v.option1 || ''} ${v.option2 || ''} ${p.title || ''} ${p.tags || ''}`.toLowerCase();

    // Material extraction
    const materials = ['silk', 'memory foam', 'foam', 'down alternative', 'down', 'latex', 'cotton', 'bamboo', 'microfiber', 'linen', 'satin', 'cooling gel', 'gel', 'glass beads', 'velvet', 'chenille', 'faux fur', 'fur', 'minky', 'knitted'];
    let material = '';
    // Check longer matches first (e.g. "memory foam" before "foam", "down alternative" before "down")
    const sortedMaterials = [...materials].sort((a, b) => b.length - a.length);
    for (const m of sortedMaterials) {
      if (comboText.includes(m)) {
        material = m;
        break;
      }
    }

    // Size extraction
    const sizes = ['cal king', 'california king', 'king', 'queen', 'full', 'double', 'twin xl', 'twin', 'standard', 'euro', 'small', 'medium', 'large', 'throw', 'body', '15lb', '20lb', '12lb', '10lb', '5lb', '18lb', '25lb', '30lb'];
    const sortedSizes = [...sizes].sort((a, b) => b.length - a.length);
    let size = '';
    for (const s of sortedSizes) {
      if (comboText.includes(s)) {
        size = s;
        break;
      }
    }

    return {
      title: variantTitle,
      available,
      price,
      material,
      size
    };
  });

  // Strip HTML from body_html
  const bodyHtml = (p.body_html || '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"').trim().substring(0, 200);

  // Price from first available variant
  const firstAvail = (p.variants || []).find(v => v.available === true || v.available === 'true');
  const firstPrice = firstAvail ? (parseFloat(firstAvail.price) || 0) : ((p.variants && p.variants[0]) ? (parseFloat(p.variants[0].price) || 0) : 0);

  // Category classification
  const titleLower = (p.title || '').toLowerCase();
  const typeLower = (p.product_type || '').toLowerCase();
  const tagsRaw = Array.isArray(p.tags) ? p.tags.join(', ') : (typeof p.tags === 'string' ? p.tags : '');
  const tagsLower = tagsRaw.toLowerCase();
  const classifyText = `${titleLower} ${typeLower} ${tagsLower}`;

  let category = 'other';
  if (classifyText.includes('weighted blanket')) category = 'weighted blanket';
  else if (classifyText.includes('blanket')) category = 'blanket';
  else if (classifyText.includes('pillow') || classifyText.includes('cushion')) category = 'pillow';
  else if (classifyText.includes('sheet') || classifyText.includes('bedding set')) category = 'sheet set';
  else if (classifyText.includes('comforter') || classifyText.includes('duvet')) category = 'comforter';
  else if (classifyText.includes('throw')) category = 'throw';
  else if (classifyText.includes('mattress') || classifyText.includes('topper')) category = 'mattress topper';
  else if (classifyText.includes('curtain')) category = 'curtain';
  else if (classifyText.includes('protector') || classifyText.includes('cover')) category = 'cover';
  else if (classifyText.includes('mask')) category = 'sleep mask';
  else if (classifyText.includes('towel')) category = 'towel';
  else if (classifyText.includes('rug') || classifyText.includes('mat')) category = 'rug';

  categoryMap[category] = (categoryMap[category] || 0) + 1;

  return {
    id: p.handle || '',
    title: p.title || '',
    price: firstPrice,
    images: shopifyImages,
    productType: p.product_type || '',
    tags: p.tags || '',
    bodyHtml,
    variants,
    _category: category
  };
});

// Summary report
console.log('\n=== SUMMARY ===');
console.log(`Total products: ${products.length}`);
console.log(`Products with Shopify CDN images: ${shopifyImageCount}`);
console.log(`Products without valid images: ${noImageCount}`);

console.log('\n=== CATEGORY DISTRIBUTION ===');
const sortedCats = Object.entries(categoryMap).sort((a, b) => b[1] - a[1]);
for (const [cat, count] of sortedCats) {
  console.log(`  ${cat}: ${count}`);
}

console.log('\n=== FIRST 10 PRODUCTS ===');
for (let i = 0; i < Math.min(10, results.length); i++) {
  const p = results[i];
  const firstImg = p.images.length > 0 ? p.images[0] : '(no image)';
  console.log(`\n  [${i + 1}] ${p.title}`);
  console.log(`      Handle: ${p.id}`);
  console.log(`      Price: $${p.price}`);
  console.log(`      Category: ${p._category}`);
  console.log(`      Images: ${p.images.length} Shopify CDN images`);
  console.log(`      First image: ${firstImg}`);
  console.log(`      Variants: ${p.variants.length}`);
  if (p.variants.length > 0) {
    console.log(`      First variant: ${JSON.stringify(p.variants[0])}`);
  }
}

// Write full results to output file
const outputPath = 'D:\\site-factory\\sites\\site-011-sleep-bedding\\nextjs\\ynm-products.json';
fs.writeFileSync(outputPath, JSON.stringify(results, null, 2), 'utf-8');
console.log(`\n=== Full results written to: ${outputPath} ===`);
console.log(`Output file size: ${(fs.statSync(outputPath).size / 1024 / 1024).toFixed(2)} MB`);
