const https = require('https');

// Try lesser-known sleep/bedding Shopify stores that may not rate-limit
const stores = [
  'sleepdoctor.com',
  'sleephealth.org',
  'bettersleep.org',
  'thesleepshop.com',
  'sleepoutfitters.com',
  'mattressdepotusa.com',
  'mattress1one.com',
  'bedsrus.com',
  'bedworld.net',
  'sleepsherpa.com',
  'mattressreviewer.com',
  'sleepopolis.com',
  'tuck.com',
  'eachnight.com',
  'naplab.com',
  'sleepjunkie.com',
  'sleepauthorities.com',
  'bestmattressonline.com',
  'sleepzoo.com',
  'mattressclarity.com',
  'sleepfoundation.org',
  'sleepopolismattress.com',
  'mattressdb.com',
  'beds.org',
  'whatsthebestbed.com',
  'thesleepshopinc.com',
  'mattressgenius.com',
  'bedsident.com',
  'sleeponlatex.com',
  'mygreenmattress.com',
  'organicmattressinc.com',
  'spindle.com',
  'restonic.com',
  'sleepmatters.ca',
  'myorganicsleep.com',
  'kenaishop.com',
  'finebedding.com',
  'snuggleblankets.com',
  'cleversilk.com',
  'quietongear.com',
  'manta-sleep.com',
  'drowsysleepco.com',
  'silkslip.com',
  'lilysilk.com',
  'fishersfinery.com',
  'teladorehome.com',
  'mayfairsilk.com',
  'alsilk.com',
  'celebratesilk.com',
  'mommesilk.com',
  'texerefabrics.com',
  'purezone.com.au',
  'etee.com',
  'treehugger.com',
  'underthecanopy.com',
  'boll-branch.com',
  'cgilinens.com',
  'linoto.com',
  'modernccotton.com',
  'plumeriabay.com',
  'quietdock.com',
  'sleepout.com',
  'beholdersnyc.com',
  'silked.com',
  'snoozeproducts.com',
  'sleepmasks.com',
  'aworldofsleep.com',
  'thesilklinen.com',
  'mulberrypark.com',
  'colonialsheets.com',
  'gizen.com',
  'magiclinen.com',
  'cottoncloud.com',
  'whitecraneusa.com',
  'silknatural.com',
  'thursdaycurtains.com',
  'quaggadesigns.com',
  'linenme.com',
  'linengallery.com',
  'freetownfurniture.com',
  'magnitudesleep.com',
  'theultimatesleep.com',
  'beddys.com',
  'bunkbedking.com',
  'potterybarnteen.com',
  'grandinroad.com',
  'improvementscatalog.com',
];

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

async function probe(store) {
  return new Promise((resolve) => {
    const url = `https://${store}/products.json?limit=5`;
    const req = https.get(url, { timeout: 8000, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, res => {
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
    await delay(300);
  }
  console.log('\n=== USABLE ===');
  results.filter(r => r.status === 200 && r.count > 0).forEach(r => console.log(r.store + ' (' + r.count + ')'));
}
main().catch(e => { console.error(e); process.exit(1); });
