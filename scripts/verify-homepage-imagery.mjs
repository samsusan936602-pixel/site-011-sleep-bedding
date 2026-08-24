import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const assets = [
  "public/images/home/nocturne-moonlit-textiles.png",
  "public/images/home/guide-pillow-loft.png",
  "public/images/home/guide-weighted-blanket.png",
  "public/images/home/guide-thread-count.png",
];

for (const asset of assets) {
  assert.ok(existsSync(asset), `Missing ${asset}`);
}

const home = readFileSync("app/page.tsx", "utf8");
for (const asset of assets) {
  assert.match(home, new RegExp(asset.replace("public", "")));
}
