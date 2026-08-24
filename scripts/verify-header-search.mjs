import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const header = readFileSync("components/layout/Header.tsx", "utf8");

assert.match(
  header,
  /import\s*\{[^}]*\bSearch\b[^}]*\}\s*from "lucide-react";/s,
  "Header should import the Search icon."
);

assert.match(
  header,
  /href="\/search"[\s\S]{0,300}aria-label="Search products"/,
  "Header should expose an accessible desktop search link."
);

assert.match(
  header,
  /href="\/search"[\s\S]{0,300}>\s*Search products\s*<\/Link>/,
  "Mobile navigation should expose a visible search entry."
);
