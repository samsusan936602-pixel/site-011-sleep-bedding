const https = require('https');

const stores = [
  'quietongear.com','manta-sleep.com','drowsysleepco.com','silkslip.com',
  ' Slipintosoft.com','lilysilk.com','fishersfinery.com','teladorehome.com',
  'mayfairsilk.com','alsilk.com','mommesilk.com','celebratesilk.com',
  'texerefabrics.com','purezone.com.au','etee.com','treehugger.com',
  ' underthecanopy.com','boll-branch.com','sheetsosgoregous.com',
  'craneandcanopy.com','purecare.com','beholdersnyc.com','quietdock.com',
  'sleepout.com','mellanni.com','danjorlinens.com','cgilinens.com',
  'linoto.com','roughlinen.com','modernccotton.com','downetc.com',
  'plumeriabay.com','cuddledown.com','thecompanystore.com'
];

const results = [];
let done = 0;

stores.forEach((s, i) => {
  const cleanStore = s.replace(/\s+/g, '');
  setTimeout(() => {
    const url = 'https://' + cleanStore + '/products.json?limit=5';
    const req = https.get(url, { timeout: 8000, headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        let count = 0;
        let titles = [];
        try { const j = JSON.parse(d); count = (j.products || []).length; titles = (j.products || []).slice(0, 3).map(p => p.title); } catch (e) {}
        results.push({ store: cleanStore, status: res.statusCode, count, titles });
        done++;
        if (done === stores.length) printResults();
      });
    });
    req.on('error', e => { results.push({ store: cleanStore, status: 0, count: 0, titles: [] }); done++; if (done === stores.length) printResults(); });
    req.on('timeout', () => { req.destroy(); results.push({ store: cleanStore, status: 0, count: 0, titles: [] }); done++; if (done === stores.length) printResults(); });
  }, i * 400);
});

function printResults() {
  const good = results.filter(r => r.status === 200 && r.count > 0);
  console.log('=== STORES WITH 200 ===');
  good.forEach(r => console.log(r.store + ' (' + r.count + ' sample) titles: ' + r.titles.join(' | ')));
  console.log('\n=== ALL RESULTS ===');
  results.forEach(r => console.log(r.store + ': ' + r.status + ' count=' + r.count));
}
