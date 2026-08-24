const https = require('https');
const fs = require('fs');
const path = require('path');

// Two confirmed stores + new candidates
const stores = [
  'puffy.com',
  'tuftandneedle.com',
  'ynmhome.com',
  'beddys.com',
  'bunkbedking.com',
  'freetownfurniture.com',
  'restonic.com',
  'mattressclarity.com',
  'sleepfoundation.org',
  'sleepopolismattress.com',
  'sleepzoo.com',
  'beds.org',
  'mattressdb.com',
  'whatsthebestbed.com',
  'sleepsherpa.com',
  'sleepopolis.com',
  'tuck.com',
  'eachnight.com',
  'naplab.com',
  'sleepauthorities.com',
  'sleepjunkie.com',
  'bestmattressonline.com',
  'mattressreviewer.com',
  'mattressgenius.com',
  'bedsrus.com',
  'bedworld.net',
  'bedsident.com',
  'thesleepshopinc.com',
  'sleepoutfitters.com',
  'mattress1one.com',
  'mattressdepotusa.com',
  'mattressfirm.com'
];

function isPlaceholder(url) {
  const l = (url || '').toLowerCase();
  return l.includes('placeholder') || l.includes('coming-soon') || l.includes('photonotavailable') || l.includes('no-image');
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

async function probe(store) {
  return new Promise((resolve) => {
    const url = `https://${store}/products.json?limit=250&page=1`;
    const req = https.get(url, { timeout: 10000, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        let count = 0;
        let titles = [];
        try { const j = JSON.parse(d); count = (j.products || []).length; titles = (j.products || []).slice(0, 3).map(p => p.title); } catch (e) {}
        resolve({ store, status: res.statusCode, count, titles });
      });
    });
    req.on('error', () => resolve({ store, status: 0, count: 0, titles: [] }));
    req.on('timeout', () => { req.destroy(); resolve({ store, status: 0, count: 0, titles: [] }); });
  });
}

async function main() {
  const results = [];
  for (const s of stores) {
    const r = await probe(s);
    results.push(r);
    if (r.status === 200 && r.count > 0) console.log(`YES ${s}: ${r.count} — ${r.titles.join(' | ')}`);
    else console.log(`NO  ${s}: ${r.status} (${r.count})`);
    await delay(600);
  }
  console.log('\n=== USABLE ===');
  results.filter(r => r.status === 200 && r.count > 0).forEach(r => console.log(r.store + ' (' + r.count + ')'));
}
main().catch(e => { console.error(e); process.exit(1); });
