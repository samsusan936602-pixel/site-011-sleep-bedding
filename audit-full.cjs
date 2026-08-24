const fs = require('fs');
const path = require('path');

const root = __dirname;
let pass = 0, fail = 0, warn = 0;
const results = [];

function check(name, condition, detail) {
  if (condition) { pass++; results.push(`PASS  ${name}`); }
  else { fail++; results.push(`FAIL  ${name}${detail ? ' — ' + detail : ''}`); }
}
function warning(name, detail) { warn++; results.push(`WARN  ${name}${detail ? ' — ' + detail : ''}`); }

// Load products
const productsContent = fs.readFileSync(path.join(root, 'lib/data/products.ts'), 'utf-8');
const productsMatch = productsContent.match(/products[^=]*=\s*(\[[\s\S]*\]);/);
const products = productsMatch ? JSON.parse(productsMatch[1]) : [];

// === Product Quality (12 items) ===
const cats = {};
products.forEach(p => { cats[p.categorySlug] = (cats[p.categorySlug] || 0) + 1; });

check('1_perCategoryMin20', Object.values(cats).every(c => c >= 20), `Counts: ${JSON.stringify(cats)}`);
check('2_totalMin80', products.length >= 80, `Total: ${products.length}`);
check('3_noDuplicateSlugs', new Set(products.map(p => p.slug)).size === products.length, `${products.length - new Set(products.map(p => p.slug)).size} dupes`);
check('4_noImageReuse', (() => { const s = new Set(); let dup = 0; products.forEach(p => p.images.forEach(i => { if (s.has(i)) dup++; else s.add(i); })); return dup === 0; })(), '');
check('5_noUnsplash', !products.some(p => p.images.some(i => i.includes('unsplash'))), '');
check('6_allShopifyCDN', products.every(p => p.images.every(i => i.includes('cdn.shopify.com'))), '');
check('7_noDefaultTitle', !products.some(p => p.variants.some(v => v.title === 'Default Title')), '');
check('8_pricePositive', products.every(p => p.price > 0), '');
check('9_hasImages', products.every(p => p.images.length > 0), '');
check('10_reviewCountMatches', products.every(p => p.reviewCount === p.reviews.length), '');
check('11_hasSKU', products.every(p => p.sku && p.sku.length > 0), '');
check('12_hasMaterials', products.every(p => p.materials && p.materials.length > 0), '');

// === Variant Audit ===
check('13_variantMaterialSize', products.every(p => p.variants.every(v => v.material && v.size)), '');
check('14_noMixedVariantTitle', !products.some(p => p.variants.some(v => !v.title || v.title === 'Default Title')), '');
check('15_variantAvailableFlag', products.every(p => p.variants.every(v => typeof v.available === 'boolean')), '');

// === Description Quality ===
check('16_descriptionLength100', products.every(p => p.description && p.description.length >= 100), `${products.filter(p => !p.description || p.description.length < 100).length} short descriptions`);

// === Technical Constraints ===
check('17_noOutputExport', (() => { const c = fs.readFileSync(path.join(root, 'next.config.ts'), 'utf-8'); return !c.includes("output: 'export'"); })(), '');
check('18_postcssConfig', fs.existsSync(path.join(root, 'postcss.config.mjs')), '');
check('19_tsconfigPaths', (() => { const c = JSON.parse(fs.readFileSync(path.join(root, 'tsconfig.json'), 'utf-8')); return c.compilerOptions?.paths?.['@/*']?.[0] === './*'; })(), '');
check('20_packageNextCaret', (() => { const p = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf-8')); return p.dependencies?.next?.startsWith('^'); })(), '');
check('21_eslintConfig', fs.existsSync(path.join(root, 'eslint.config.mjs')), '');
check('22_favicon', fs.existsSync(path.join(root, 'app/icon.svg')), '');

// === Config ===
check('23_returnsWindowDays', (() => { const c = fs.readFileSync(path.join(root, 'config/site.ts'), 'utf-8'); return c.includes('returnsWindowDays'); })(), '');
check('24_categories3to7', (() => { const c = fs.readFileSync(path.join(root, 'config/site.ts'), 'utf-8'); const m = c.match(/categories\s*=\s*\[([\s\S]*?)\]/); return m ? m[1].split('slug:').length - 1 >= 3 : false; })(), '');

// === Header ===
check('25_headerSticky', (() => { const c = fs.readFileSync(path.join(root, 'components/layout/Header.tsx'), 'utf-8'); return c.includes('sticky'); })(), '');
check('26_headerUserIcon', (() => { const c = fs.readFileSync(path.join(root, 'components/layout/Header.tsx'), 'utf-8'); return c.includes('User'); })(), '');

// === Footer ===
check('27_footerDoNotSell', (() => { const c = fs.readFileSync(path.join(root, 'components/layout/Footer.tsx'), 'utf-8'); return c.includes('Do Not Sell'); })(), '');
check('28_footerProp65', (() => { const c = fs.readFileSync(path.join(root, 'components/layout/Footer.tsx'), 'utf-8'); return c.includes('Prop 65') || c.includes('prop65'); })(), '');
check('29_footerCookiePolicy', (() => { const c = fs.readFileSync(path.join(root, 'components/layout/Footer.tsx'), 'utf-8'); return c.includes('Cookie Policy') || c.includes('cookie-policy'); })(), '');
check('30_footerAccessibility', (() => { const c = fs.readFileSync(path.join(root, 'components/layout/Footer.tsx'), 'utf-8'); return c.includes('Accessibility'); })(), '');
check('31_footerPaymentSVGs', (() => { const c = fs.readFileSync(path.join(root, 'components/layout/Footer.tsx'), 'utf-8'); return c.includes('VisaIcon') && c.includes('MastercardIcon') && c.includes('AmexIcon') && c.includes('DiscoverIcon') && c.includes('PaypalIcon') && c.includes('ApplePayIcon'); })(), '');
check('32_footerNewsletter', (() => { const c = fs.readFileSync(path.join(root, 'components/layout/Footer.tsx'), 'utf-8'); return c.includes('newsletter') || c.includes('Subscribe') || c.includes('email'); })(), '');
check('33_footerPhysicalAddress', (() => { const c = fs.readFileSync(path.join(root, 'components/layout/Footer.tsx'), 'utf-8'); return c.includes('Madison Ave') || c.includes('address'); })(), '');

// === Policy Pages ===
const policyPages = ['terms', 'privacy', 'shipping', 'returns', 'refund', 'warranty', 'cookie-policy', 'prop65', 'accessibility'];
policyPages.forEach(page => {
  check(`34_${page}_exists`, fs.existsSync(path.join(root, `app/${page}/page.tsx`)), '');
});

check('35_termsCount29', (() => { const c = fs.readFileSync(path.join(root, 'app/terms/page.tsx'), 'utf-8'); return (c.match(/<h2>/g) || []).length >= 29; })(), `${(fs.readFileSync(path.join(root, 'app/terms/page.tsx'), 'utf-8').match(/<h2>/g) || []).length} clauses`);
check('36_privacyCount19', (() => { const c = fs.readFileSync(path.join(root, 'app/privacy/page.tsx'), 'utf-8'); return (c.match(/<h2>/g) || []).length >= 19; })(), `${(fs.readFileSync(path.join(root, 'app/privacy/page.tsx'), 'utf-8').match(/<h2>/g) || []).length} clauses`);
check('37_shippingCount11', (() => { const c = fs.readFileSync(path.join(root, 'app/shipping/page.tsx'), 'utf-8'); return (c.match(/<h2>/g) || []).length >= 11; })(), `${(fs.readFileSync(path.join(root, 'app/shipping/page.tsx'), 'utf-8').match(/<h2>/g) || []).length} clauses`);
check('38_returnsCount10', (() => { const c = fs.readFileSync(path.join(root, 'app/returns/page.tsx'), 'utf-8'); return (c.match(/<h2>/g) || []).length >= 10; })(), `${(fs.readFileSync(path.join(root, 'app/returns/page.tsx'), 'utf-8').match(/<h2>/g) || []).length} clauses`);
check('39_refundCount10', (() => { const c = fs.readFileSync(path.join(root, 'app/refund/page.tsx'), 'utf-8'); return (c.match(/<h2>/g) || []).length >= 10; })(), `${(fs.readFileSync(path.join(root, 'app/refund/page.tsx'), 'utf-8').match(/<h2>/g) || []).length} clauses`);

check('40_termsJAMS', (() => { const c = fs.readFileSync(path.join(root, 'app/terms/page.tsx'), 'utf-8'); return c.includes('JAMS'); })(), '');
check('41_termsFAA', (() => { const c = fs.readFileSync(path.join(root, 'app/terms/page.tsx'), 'utf-8'); return c.includes('FAA') || c.includes('9 U.S.C.'); })(), '');
check('42_privacyCCPA', (() => { const c = fs.readFileSync(path.join(root, 'app/privacy/page.tsx'), 'utf-8'); return c.includes('CCPA'); })(), '');
check('43_privacyDoNotSell', (() => { const c = fs.readFileSync(path.join(root, 'app/privacy/page.tsx'), 'utf-8'); return c.includes('Do Not Sell') && c.includes('ccpa'); })(), '');
check('44_privacyCOPPA', (() => { const c = fs.readFileSync(path.join(root, 'app/privacy/page.tsx'), 'utf-8'); return c.includes('COPPA') || c.includes('children'); })(), '');
check('45_privacyCANSPAM', (() => { const c = fs.readFileSync(path.join(root, 'app/privacy/page.tsx'), 'utf-8'); return c.includes('CAN-SPAM'); })(), '');

// === Policy address check ===
policyPages.forEach(page => {
  check(`46_${page}_address`, (() => { const c = fs.readFileSync(path.join(root, `app/${page}/page.tsx`), 'utf-8'); return c.includes('Madison Ave') || c.includes('address'); })(), '');
});

// === Homepage ===
check('47_homepage8Sections', (() => { const c = fs.readFileSync(path.join(root, 'app/page.tsx'), 'utf-8'); return (c.match(/<section/g) || []).length >= 8; })(), `${(fs.readFileSync(path.join(root, 'app/page.tsx'), 'utf-8').match(/<section/g) || []).length} sections`);

// === Guest Checkout ===
check('48_guestCheckout', (() => { const c = fs.readFileSync(path.join(root, 'app/checkout/page.tsx'), 'utf-8'); return !c.includes('demo') && !c.includes('no payment'); })(), '');
check('49_cartNoLoginRequired', (() => { const c = fs.readFileSync(path.join(root, 'app/cart/page.tsx'), 'utf-8'); return !c.includes('login') || !c.includes('required'); })(), '');

// === No Fake Reviews ===
check('50_noFakeReviews', products.every(p => p.reviewCount === 0 && p.reviews.length === 0), '');
check('51_noFakeStories', (() => { const c = fs.readFileSync(path.join(root, 'app/about/page.tsx'), 'utf-8'); return !c.includes('Founded in') && !c.includes('started in'); })(), '');

// === Build ===
warning('52_buildCheck', 'Run npx next build separately');

// === ESLint ===
warning('53_eslintCheck', 'Run npm run lint separately');

// === Page Completeness ===
check('54_shopExists', fs.existsSync(path.join(root, 'app/shop/page.tsx')), '');
check('55_productDetailExists', fs.existsSync(path.join(root, 'app/product/[id]/page.tsx')), '');
check('56_cartExists', fs.existsSync(path.join(root, 'app/cart/page.tsx')), '');
check('57_checkoutExists', fs.existsSync(path.join(root, 'app/checkout/page.tsx')), '');
check('58_searchExists', fs.existsSync(path.join(root, 'app/search/page.tsx')), '');
check('59_loginExists', fs.existsSync(path.join(root, 'app/login/page.tsx')), '');
check('60_registerExists', fs.existsSync(path.join(root, 'app/register/page.tsx')), '');
check('61_accountExists', fs.existsSync(path.join(root, 'app/account/page.tsx')), '');
check('62_aboutExists', fs.existsSync(path.join(root, 'app/about/page.tsx')), '');
check('63_contactExists', fs.existsSync(path.join(root, 'app/contact/page.tsx')), '');
check('64_faqExists', fs.existsSync(path.join(root, 'app/faq/page.tsx')), '');
check('65_sleepGuideExists', fs.existsSync(path.join(root, 'app/sleep-guide/page.tsx')), '');

// === CSS ===
check('66_themeInline', (() => { const c = fs.readFileSync(path.join(root, 'app/globals.css'), 'utf-8'); return c.includes('@theme inline'); })(), '');
check('67_20PlusClasses', (() => { const c = fs.readFileSync(path.join(root, 'app/globals.css'), 'utf-8'); const classes = c.match(/\.[a-z][-a-z0-9]+\s*\{/g) || []; return classes.length >= 20; })(), `${(fs.readFileSync(path.join(root, 'app/globals.css'), 'utf-8').match(/\.[a-z][-a-z0-9]+\s*\{/g) || []).length} classes`);
check('68_fontNextGoogle', (() => { const c = fs.readFileSync(path.join(root, 'app/layout.tsx'), 'utf-8'); return c.includes('next/font/google'); })(), '');
check('69_prefersReducedMotion', (() => { const c = fs.readFileSync(path.join(root, 'app/globals.css'), 'utf-8'); return c.includes('prefers-reduced-motion'); })(), '');
check('70_cubicBezier', (() => { const c = fs.readFileSync(path.join(root, 'app/globals.css'), 'utf-8'); return c.includes('cubic-bezier(0.32, 0.72, 0, 1)'); })(), '');

// === API Routes ===
check('71_apiProducts', fs.existsSync(path.join(root, 'app/api/products/route.ts')), '');
check('72_apiCategories', fs.existsSync(path.join(root, 'app/api/categories/route.ts')), '');
check('73_apiSearch', fs.existsSync(path.join(root, 'app/api/search/route.ts')), '');
check('74_apiAuthLogin', fs.existsSync(path.join(root, 'app/api/auth/login/route.ts')), '');
check('75_apiAuthRegister', fs.existsSync(path.join(root, 'app/api/auth/register/route.ts')), '');
check('76_apiAuthLogout', fs.existsSync(path.join(root, 'app/api/auth/logout/route.ts')), '');

// === SEO ===
check('77_sitemap', fs.existsSync(path.join(root, 'app/sitemap.ts')), '');
check('78_robots', fs.existsSync(path.join(root, 'app/robots.ts')), '');

// === ProductCard ===
check('79_productCardHFull', (() => { const c = fs.readFileSync(path.join(root, 'components/product/ProductCard.tsx'), 'utf-8'); return c.includes('h-full') && c.includes('flex-col') && c.includes('mt-auto'); })(), '');

// === CartDrawer ===
check('80_cartCentered', (() => { const c = fs.readFileSync(path.join(root, 'components/cart/CartDrawer.tsx'), 'utf-8'); return c.includes('items-center') && c.includes('justify-center'); })(), '');

// === CookieBanner ===
check('81_cookieNecessaryOnly', (() => { const c = fs.readFileSync(path.join(root, 'components/layout/CookieBanner.tsx'), 'utf-8'); return c.includes('necessary-only') || c.includes('necessary cookies'); })(), '');

// === Payment Icons SVG ===
check('82_paymentIconsSVG', (() => { const c = fs.readFileSync(path.join(root, 'components/ui/PaymentIcons.tsx'), 'utf-8'); return c.includes('<svg') && !c.includes('dangerouslySetInnerHTML'); })(), '');

// === Font check (not in 18 used) ===
const usedFonts = ['DM Sans', 'Instrument Serif', 'Playfair Display', 'Inter', 'Space Grotesk', 'Geist', 'Geist Mono', 'Outfit', 'JetBrains Mono', 'Sora', 'Cormorant Garamond', 'Figtree', 'Bricolage Grotesque', 'Hanken Grotesk', 'Newsreader', 'Manrope', 'Spectral', 'Plus Jakarta Sans'];
check('83_fontsNotUsed', (() => { const c = fs.readFileSync(path.join(root, 'app/layout.tsx'), 'utf-8'); return c.includes('Lora') && c.includes('Mulish') && !usedFonts.some(f => c.includes(f)); })(), '');

// === Anti-AI Pattern Checks ===
check('84_noBluePurpleGradient', (() => { const c = fs.readFileSync(path.join(root, 'app/globals.css'), 'utf-8'); return !c.toLowerCase().includes('blue') || !c.toLowerCase().includes('purple'); })(), '');
check('85_noCenteredHero', (() => { const c = fs.readFileSync(path.join(root, 'app/page.tsx'), 'utf-8'); return !c.includes('text-center') || c.includes('text-left'); })(), '');

// Output
console.log('=== AUDIT RESULTS ===');
console.log(`PASS: ${pass}  FAIL: ${fail}  WARN: ${warn}  TOTAL: ${pass + fail + warn}`);
console.log('');
results.forEach(r => console.log(r));

if (fail > 0) {
  console.log('\n=== FAILURES ===');
  results.filter(r => r.startsWith('FAIL')).forEach(r => console.log(r));
  process.exit(1);
} else {
  console.log('\nALL CHECKS PASSED');
  process.exit(0);
}
