# Nocturne Homepage Promotional Imagery QA

## Comparison Target

- Source visual truth: `C:\Users\app\.codex\generated_images\019fd0d6-ce7a-7bf1-9ff9-40c9989f8945\exec-d7977ad4-453c-48f0-ad88-7277b05f2df9.png`
- Rendered implementation: `.playwright-cli\element-2026-08-05T08-00-36-275Z.png`
- Side-by-side evidence: `output\playwright\hero-reference-vs-implementation.png`
- Route and state: `/`, selected hero design, cookie banner dismissed for the final desktop capture.
- Desktop viewport: `1440 x 1000` CSS px, device scale factor `1`.
- Source image: `1672 x 941` px; implementation hero capture: `1216 x 737` px. Both were normalized to `675` px height in the side-by-side evidence before comparison.
- Mobile viewport: `390 x 844` CSS px, device scale factor `1`; evidence: `.playwright-cli\page-2026-08-05T07-59-28-364Z.png`.

## Comparison History

1. Initial desktop browser run found React development/production RSC mismatch errors and one prefetch 500. The issue was caused by the existing 3211 development server using artifacts from before the latest production build.
2. Fixed by stopping only the verified process listening on port 3211 and starting a fresh Next development server. Final console check: `0` errors and `0` warnings.

## Findings

No actionable P0, P1, or P2 differences.

- **Fonts and typography:** Existing Lora headline and Mulish body scale retain their hierarchy. The cream scrim keeps navy body copy and buttons legible over the generated background at desktop and mobile widths.
- **Spacing and layout rhythm:** Existing hero content and calls to action remain in document order. The background is right-focal and does not crowd the left copy column.
- **Colors and visual tokens:** The rendered image preserves the intended cream, navy, and brass relationship. The scrim provides an intentional soft transition rather than a hard image edge.
- **Image quality and asset fidelity:** The selected hero material image is used directly as the Hero background. The three guide assets share its moonlit textile direction and appear at correct 16:10 crops; no product imagery was replaced.
- **Copy and content:** Existing product, shipping, returns, and guide copy is unchanged.

## Interaction Evidence

- Clicked `Weighted Blankets` in the homepage category tag cloud; the resulting product list updated to weighted-blanket products.
- Clicked `Got it` in the necessary-only cookie banner; the banner dismissed.
- Desktop DOM snapshot contained the homepage headline, both hero CTAs, all three guide images, and expected navigation controls.

## Follow-up Polish

- [P3] At 390 px, the pre-existing three-column hero metadata has naturally tight wrapping. It remains readable after dismissing the cookie banner and is not caused by the new imagery.

final result: passed
