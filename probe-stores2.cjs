const https = require('https');

const stores = [
  'silkandsnow.com','myorganicsleep.com','sleepmatters.ca',
  'nestbedding.com','spindle.com','dreamfoambedding.com',
  'kenaishop.com','sleepopolismattress.com','plushBeds.com',
  'mattressclarity.com','slumbercloud.com','restorganic.com',
  'organicmattressinc.com','sleeponlatex.com','mygreenmattress.com',
  'woolroom.com','rawganique.com','cleversilk.com',
  'finebedding.com','snuggleblankets.com','gravityblankets.com',
  'ynmhome.com','bearaby.com','hushblankets.com',
  'balooliving.com','thecompanystore.com','cuddledown.com',
  'vermontcountrystore.com','garnetbath.com','llbean.com',
  'landsend.com','potterybarnteen.com'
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
