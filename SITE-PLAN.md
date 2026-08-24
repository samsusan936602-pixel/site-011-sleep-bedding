# SITE-011 Nocturne — Sleep & Bedding Accessories

## Brand
- **Name**: Nocturne
- **Domain**: nocturne.shop
- **Target**: US, 25-55, household income $50k+, values sleep quality
- **Tone**: Calm, grounded, editorial, trustworthy
- **Competitors**: Brooklinen, Casper, Parachute

## Categories (6)
| Slug | Name | Target |
|------|------|--------|
| pillows | Pillows | 25-30 |
| weighted-blankets | Weighted Blankets | 20-25 |
| sleep-masks | Sleep Masks | 20-25 |
| bedding-sets | Bedding Sets | 25-30 |
| mattress-toppers | Mattress Toppers | 20-25 |
| sleep-accessories | Sleep Accessories | 20-25 |

## Design System

### DIRECTION: Calm editorial with night-sky warmth
### MOOD: Restful, cocooning, grounded
### PALETTE: Cream #F5F0E8 + Navy #1B2A4E + Brass #B8860B
### TYPE: Lora (display, serif) + Mulish (body, sans)
### LAYOUT: Text-driven hero, floating tag cloud categories, list+thumbnail products
### SIGNATURE: "Night Sky" gradient strip between sections — deep navy fading to cream

### Color Tokens
- bg: #F5F0E8 (cream)
- bg-secondary: #EDE7DB
- surface: #FFFFFF
- surface-elevated: #FAF6EF
- text: #1B2A4E (navy)
- text-secondary: #3D4F6E
- text-muted: #7A8499
- accent: #B8860B (brass)
- accent-hover: #9A7209
- accent-bright: #D4A82E
- accent-soft: #E8D08A
- accent-glow: rgba(184, 134, 11, 0.14)
- navy: #1B2A4E
- navy-light: #2D3F66
- navy-dark: #0F1A33
- border: rgba(27, 42, 78, 0.12)

### Fonts (not in 18 used)
- Display: Lora (serif, weights 400-700, italic)
- Body: Mulish (sans, weights 300-800)

## Layout Differentiation (vs 10 sites)

| Dimension | SITE-010 | SITE-011 |
|-----------|----------|----------|
| Hero | Minimal Editorial | Text-Driven (large type, night gradient) |
| Categories | Dropdown Accordion | Floating Tag Cloud |
| Products | Horizontal Carousel | List + Thumbnail (editorial) |
| Colors | Forest+Gold+Linen | Cream+Navy+Brass |
| Fonts | Spectral+Plus Jakarta Sans | Lora+Mulish |
| Animation | Magnetic hover | Liquid Morph (fluid transitions) |
| Signature | Seed Catalog numbering | Night Sky gradient strip |

## Anti-AI Pattern Check
1. No blue-purple gradient — using navy+cream+brass
2. No uniform card grids — using list+thumbnail
3. No centered hero — left-aligned text-driven
4. No Inter font — using Lora+Mulish
5. No opacity:0.8 hover — designed hover states
6. No box-shadow everywhere — borders + selective elevation
7. No identical sections — alternating dark/light rhythm
8. No 12px radius everywhere — mixed radii (8px buttons, 16px cards, 0px tags)
9. No stock photos — Shopify CDN product images only
10. No AI default palette — cream+navy+brass, not beige+brass+espresso

## Policy Pages (9+)
- Terms (30+ clauses, JAMS+FAA)
- Privacy (19+ clauses, CCPA+CPRA+COPPA+CAN-SPAM+Do Not Sell)
- Shipping (11+ clauses)
- Returns (10+ clauses, 7-day window)
- Refund (10+ clauses)
- Warranty
- Cookie Policy (8+ clauses)
- Prop 65 (chemical disclosure for foam/silk products)
- Accessibility (7+ clauses)
- Contact / FAQ / Sleep Guide

## Technical
- Next.js 15 ^15.5.0 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
- Port 3211
- Sticky header, centered cart drawer, guest checkout
- 6 SVG payment icons, auth pages, search
- cubic-bezier(0.32, 0.72, 0, 1) transitions
