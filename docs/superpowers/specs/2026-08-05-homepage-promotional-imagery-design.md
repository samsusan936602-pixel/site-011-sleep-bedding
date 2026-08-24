# Nocturne Homepage Promotional Imagery Design

## Goal

Replace the text-only homepage hero treatment with selected moonlit textile imagery while preserving its existing copy, calls to action, and accessibility. Add three editorial guide images to the homepage guide cards only.

## Selected Direction

The user selected the second generated direction: warm cream plaster, textured navy textile, brass lamp, and a soft circular moonlight shadow. It is a brand-atmosphere image, not product photography.

## Scope

- Add one desktop hero background asset with a cream-to-transparent reading overlay so the existing navy text remains legible.
- Add three related guide-card images for pillow loft, weighted blankets, and thread count articles.
- Keep Shopify CDN product images unchanged everywhere else.
- Keep Lora, Mulish, Navy `#1B2A4E`, Brass `#B8860B`, and Cream `#F5F0E8` intact.

## Exclusions

- No generated image may depict a branded or exact sellable product.
- No changes to pricing, products, claims, policies, authentication, or checkout.
- No social links or UI redesign.

## Responsive and Accessibility Behavior

- The hero background uses `background-size: cover` and its right-side focal point is retained on narrow screens.
- A cream scrim protects copy contrast across all breakpoints.
- Decorative guide images use descriptive article alt text and lazy loading.
- The hero image is decorative because the adjacent headline and copy convey the content; it is hidden from assistive technology.

## Verification

- A source-level asset check confirms all four generated files exist and are referenced by the homepage.
- `npx next build` confirms linting, types, static generation, and production compilation.
