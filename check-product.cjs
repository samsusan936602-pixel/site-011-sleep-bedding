const fs = require('fs');
const http = require('http');

const c = fs.readFileSync(__dirname + '/lib/data/products.ts', 'utf8');
const m = c.match(/"id":\s*"([^"]+)"/);
if (!m) { console.log('no id found'); process.exit(1); }

const productId = m[1];
console.log('Testing product page for id:', productId);

const req = http.get({hostname:'127.0.0.1', port:3211, path:'/product/'+productId, timeout:30000}, res => {
  console.log('PRODUCT:', res.statusCode);
  res.on('data', ()=>{});
  res.on('end', ()=>process.exit(0));
});
req.on('error', e => { console.log('ERROR:', e.message); process.exit(1); });
req.on('timeout', () => { req.destroy(); console.log('TIMEOUT'); process.exit(1); });
