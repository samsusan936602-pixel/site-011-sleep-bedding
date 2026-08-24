const http = require('http');
const routes = ['/','/shop','/about','/contact','/faq','/sleep-guide','/cart','/checkout','/search','/login','/register','/account','/privacy','/terms','/shipping','/returns','/refund','/warranty','/cookie-policy','/prop65','/accessibility','/api/products','/api/categories','/api/search','/api/auth/login','/api/auth/register','/api/auth/logout','/sitemap.xml','/robots.txt'];
let done = 0;
const results = [];
routes.forEach(r => {
  const req = http.get({hostname:'127.0.0.1',port:3211,path:r,timeout:30000}, res => {
    results.push({path:r,status:res.statusCode});
    res.on('data',()=>{});
    res.on('end',()=>{
      done++;
      if (done === routes.length) {
        results.sort((a,b)=>a.path.localeCompare(b.path));
        results.forEach(x=>console.log(x.status + ' ' + x.path));
        const fails = results.filter(x=>x.status>=400);
        console.log('\nTotal: ' + results.length + ' routes, ' + fails.length + ' failures');
        if (fails.length>0) { console.log('FAILED:'); fails.forEach(f=>console.log('  ' + f.status + ' ' + f.path)); }
        process.exit(0);
      }
    });
  });
  req.on('timeout',()=>{req.destroy();results.push({path:r,status:0});done++;if(done===routes.length){results.sort((a,b)=>a.path.localeCompare(b.path));results.forEach(x=>console.log(x.status+' '+x.path));process.exit(0);}});
  req.on('error',()=>{results.push({path:r,status:0});done++;if(done===routes.length){results.sort((a,b)=>a.path.localeCompare(b.path));results.forEach(x=>console.log(x.status+' '+x.path));process.exit(0);}});
});
