# Homepage Promotional Imagery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add selected atmospheric imagery to Nocturne's homepage hero and three non-product sleep-guide cards without changing real product imagery.

**Architecture:** Generated PNG assets are stored under `public/images/home/` and referenced through a small local asset map in `app/page.tsx`. The hero retains its semantic text and actions; the visual is a decorative CSS background with a contrast scrim. Guide card artwork replaces only the existing product-image expressions.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS v4, built-in Image Gen assets, Node.js assertions.

---

### Task 1: Establish a source-level regression check

**Files:**
- Create: `scripts/verify-homepage-imagery.mjs`
- Test: `scripts/verify-homepage-imagery.mjs`

- [ ] **Step 1: Write the failing test**

```js
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const assets = [
  "public/images/home/nocturne-moonlit-textiles.png",
  "public/images/home/guide-pillow-loft.png",
  "public/images/home/guide-weighted-blanket.png",
  "public/images/home/guide-thread-count.png",
];

for (const asset of assets) assert.ok(existsSync(asset), `Missing ${asset}`);

const home = readFileSync("app/page.tsx", "utf8");
for (const asset of assets) assert.match(home, new RegExp(asset.replace("public", "")));
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node scripts/verify-homepage-imagery.mjs`

Expected: failure because the generated assets and homepage references do not yet exist.

- [ ] **Step 3: Keep the check as a lightweight regression guard**

The file must remain dependency-free and only verify the four image paths plus the homepage source references.

- [ ] **Step 4: Run the test after implementation**

Run: `node scripts/verify-homepage-imagery.mjs`

Expected: exit code `0`.

### Task 2: Add the generated image assets

**Files:**
- Create: `public/images/home/nocturne-moonlit-textiles.png`
- Create: `public/images/home/guide-pillow-loft.png`
- Create: `public/images/home/guide-weighted-blanket.png`
- Create: `public/images/home/guide-thread-count.png`

- [ ] **Step 1: Persist the user-selected hero result**

Copy the second displayed Image Gen result to `public/images/home/nocturne-moonlit-textiles.png` without modifying it.

- [ ] **Step 2: Generate the three supporting editorial assets**

Use the selected hero's warm plaster, cream linen, midnight navy, and restrained brass palette. Each asset is a 16:10 editorial article image with no text, logos, brand labels, or misleading exact commercial product representation.

- [ ] **Step 3: Verify all source files exist**

Run: `node scripts/verify-homepage-imagery.mjs`

Expected: it still fails only because `app/page.tsx` does not yet refer to the asset paths.

### Task 3: Integrate the image assets in the homepage

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Define the local image map**

```ts
const homeImages = {
  hero: "/images/home/nocturne-moonlit-textiles.png",
  pillowLoft: "/images/home/guide-pillow-loft.png",
  weightedBlanket: "/images/home/guide-weighted-blanket.png",
  threadCount: "/images/home/guide-thread-count.png",
} as const;
```

- [ ] **Step 2: Apply the hero as a decorative background**

Add an `aria-hidden` absolute background layer with `backgroundImage`, right-aligned focal point, and a left-to-right cream scrim. Preserve the existing headline, paragraph, links, trust information, animation timings, and document order.

- [ ] **Step 3: Replace only article card image sources**

Use `homeImages.pillowLoft`, `homeImages.weightedBlanket`, and `homeImages.threadCount` in the three guide entries. Set the guide images to `object-cover` with the existing 16:10 card frame, leaving real product imagery elsewhere untouched.

- [ ] **Step 4: Run the regression check**

Run: `node scripts/verify-homepage-imagery.mjs`

Expected: exit code `0`.

### Task 4: Verify production readiness

**Files:**
- Verify: `app/page.tsx`
- Verify: `public/images/home/*`

- [ ] **Step 1: Run the production build**

Run: `npx next build`

Expected: exit code `0` with all homepage routes statically generated.

- [ ] **Step 2: Verify the startup route through Node HTTP**

Run the required Node `http.get` probe against `127.0.0.1:3211` after the existing dev-server startup procedure.

Expected: `HOME: 200`.
