const https = require('https');

const stores = [
  'brooklinen.com','casper.com','parachutehome.com','bollandbranch.com',
  'saatva.com','purple.com','tuftandneedle.com','helixsleep.com',
  'nectarsleep.com','laylasleep.com','plushbeds.com','avocadogreenmattress.com',
  'ettitude.com','buffy.co','sheex.com','silkandsnow.com',
  'puffy.com','ghostbed.com','amerisleep.com','cocoonbysealy.com',
  'theultimatesleep.com','magnitudesleep.com','sleepnumber.com',
  'tempurpedic.com','tommybahama.com','potterybarn.com','westelm.com',
  'crateandbarrel.com','dwr.com','ballarddesigns.com',
  'thecompanystore.com','lalandhome.com'
];

const results = [];
let done = 0;

stores.forEach((s, i) => {
  setTimeout(() => {
    const url = 'https://' + s + '/products.json?limit=5';
    const req = https.get(url, { timeout: 8000, headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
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
  }, i * 400);
});

function printResults() {
  const good = results.filter(r => r.status === 200 && r.count > 0);
  console.log('=== STORES WITH 200 ===');
  good.forEach(r => console.log(r.store + ' (' + r.count + ' sample) titles: ' + r.titles.join(' | ')));
  console.log('\n=== ALL RESULTS ===');
  results.forEach(r => console.log(r.store + ': ' + r.status + ' count=' + r.count));
}
