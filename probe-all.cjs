const https = require('https');

const stores = [
  'quietongear.com','manta-sleep.com','drowsysleepco.com','silkslip.com',
  'lilysilk.com','teladorehome.com','alsilk.com','celebratesilk.com',
  'mayfairsilk.com','fishersfinery.com','texerefabrics.com',
  'underthecanopy.com','beholdersnyc.com','craneandcanopy.com',
  'purecare.com','danjorlinens.com','cgilinens.com',
  'linoto.com','mellanni.com','downetc.com',
  'roughlinen.com','boll-branch.com','modernccotton.com',
  'plumeriabay.com','cuddledown.com','thecompanystore.com',
  'slumbercloud.com','bearaby.com','gravityblankets.com',
  'hushblankets.com','balooliving.com','ynmhome.com',
  'tuftandneedle.com','puffy.com','nestbedding.com',
  'dreamfoambedding.com','spindle.com','sleeponlatex.com',
  'mygreenmattress.com','avocadogreenmattress.com','plushbeds.com',
  'ghostbed.com','amerisleep.com','cocoonbysealy.com',
  'silkandsnow.com','nectarsleep.com','helixsleep.com',
  'purple.com','laylasleep.com','saatva.com',
  'casper.com','brooklinen.com','parachutehome.com',
  'bollandbranch.com','ettitude.com','buffy.co','sheex.com'
];

const results = [];
let done = 0;

stores.forEach((s, i) => {
  setTimeout(() => {
    const url = 'https://' + s + '/products.json?limit=250&page=1';
    const req = https.get(url, { timeout: 10000, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        let count = 0;
        let titles = [];
        try { const j = JSON.parse(d); count = (j.products || []).length; titles = (j.products || []).slice(0, 3).map(p => p.title); } catch (e) {}
        results.push({ store: s, status: res.statusCode, count, titles });
        done++;
        if (done === stores.length) printResults();
      });
    });
    req.on('error', e => { results.push({ store: s, status: 0, count: 0, titles: [] }); done++; if (done === stores.length) printResults(); });
    req.on('timeout', () => { req.destroy(); results.push({ store: s, status: 0, count: 0, titles: [] }); done++; if (done === stores.length) printResults(); });
  }, i * 600);
});

function printResults() {
  const good = results.filter(r => r.status === 200 && r.count > 0);
  console.log('=== STORES WITH 200 ===');
  good.forEach(r => console.log(r.store + ' (' + r.count + ' products) titles: ' + r.titles.join(' | ')));
  console.log('\n=== ALL RESULTS ===');
  results.filter(r => r.status !== 200 || r.count === 0).forEach(r => console.log(r.store + ': ' + r.status + ' count=' + r.count));
}
