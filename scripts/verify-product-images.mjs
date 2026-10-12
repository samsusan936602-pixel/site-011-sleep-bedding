import { products } from '../lib/data/products.ts';
const urls = [...new Set(products.map(p => p.images[0]))];
const failures = [];
let cursor = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (cursor < urls.length) {
    const url = urls[cursor++];
    try {
      const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(20000) });
      if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) failures.push({ url, status: response.status });
    } catch (error) { failures.push({ url, error: error.message }); }
  }
}));
console.log(JSON.stringify({ checked: urls.length, failures }, null, 2));
process.exitCode = failures.length ? 1 : 0;
