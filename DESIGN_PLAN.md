# MegaWatts Website — Design Plan

## Color Strategy & Usage Per Section

### Brand Palette (Fixed)
```css
--mw-orange: #FF5A1F     /* Primary accent - CTAs, active states, glow effects */
--mw-ember: #C4390B      /* Hover states, gradient depth, secondary accents */
--mw-charcoal: #16151A   /* Primary dark surface, hero backgrounds */
--mw-black: #0A0A0C      /* Deep backgrounds, footer */
--mw-white: #FAFAF8      /* Light text, light section backgrounds */
--mw-stone: #C9C6BE      /* Secondary text on dark, dividers, muted content */
```

### Section-by-Section Color Application

**Hero**
- Background: `--mw-charcoal` with photo overlay
- Headline: `--mw-white`
- Supporting text: `--mw-stone`
- Primary CTA: `--mw-orange` background, `--mw-white` text
- Secondary CTA: transparent border `--mw-stone`, hover to `--mw-orange`
- Signature glow: `--mw-orange` at 15% opacity, radial gradient

**About**
- Background: `--mw-white` (transition from dark hero)
- Headline: `--mw-charcoal`
- Body: `--mw-charcoal` at 80% opacity
- Accent line/border: `--mw-orange` as thin divider

**Featured Products**
- Background: light gray (#F5F5F3 — warmer than pure gray, not in brand palette but necessary neutral)
- Card backgrounds: `--mw-white`
- Text: `--mw-charcoal`
- Hover glow: `--mw-orange` at 20% opacity
- Price/category badge: `--mw-stone` text

**Product Catalog**
- Background: `--mw-white`
- Filter pills (inactive): `--mw-white` border `--mw-stone`
- Filter pills (active): `--mw-orange` background, `--mw-white` text
- Cards: same as Featured Products

**Distributor Section**
- Background: `--mw-charcoal` (dark pull-out section for emphasis)
- Headline: `--mw-white`
- Body: `--mw-stone`
- CTA: `--mw-orange` with `--mw-ember` hover

**Projects Gallery**
- Background: `--mw-black` (deepest surface for photo gallery)
- Captions: `--mw-stone`
- Category labels: `--mw-orange`

**Why MegaWatts**
- Background: `--mw-white`
- Icons: `--mw-orange` (or outlined in `--mw-charcoal`)
- Headlines: `--mw-charcoal`

**Contact / Footer**
- Background: `--mw-black`
- Text: `--mw-stone`
- Links hover: `--mw-orange`
- WhatsApp floating button: `--mw-orange` background, white icon

---

## Typography Scale & Usage

### Typefaces
- **Display:** Space Grotesk (weights: 500, 600, 700)
- **Body:** Inter (weights: 400, 500, 600)

### Mobile-First Type Scale (16px base)

```
Hero Headline:       42px / 1.1 leading / -0.02em tracking / Space Grotesk 700
Section Headline:    32px / 1.2 leading / -0.01em tracking / Space Grotesk 600
Subsection:          24px / 1.3 leading / normal tracking / Space Grotesk 600
Body Large:          18px / 1.6 leading / normal / Inter 400
Body:                16px / 1.6 leading / normal / Inter 400
Body Small:          14px / 1.5 leading / normal / Inter 400
Eyebrow/Label:       12px / 1.4 leading / +0.05em tracking / Space Grotesk 600 uppercase
Button:              16px / 1 leading / normal / Space Grotesk 500
```

### Desktop Scale (Breakpoint: 768px+)

```
Hero Headline:       72px / 1.05 leading / -0.02em tracking
Section Headline:    48px / 1.15 leading / -0.01em tracking
Subsection:          32px / 1.25 leading
Body Large:          20px / 1.6 leading
Body:                18px / 1.6 leading
Body Small:          16px / 1.5 leading
```

---

## Hero Layout — Mobile Wireframe

```
┌─────────────────────────────────────┐
│  [Logo]              [Menu Icon]    │ ← Sticky nav, 60px h
├─────────────────────────────────────┤
│                                     │
│   ╔═══════════════════════════╗    │
│   ║                           ║    │
│   ║   [Hero Image/Video]      ║    │ ← Full viewport height
│   ║   with subtle radial      ║    │   Photo: modern lit space
│   ║   orange glow overlay     ║    │   Gradient overlay: 
│   ║                           ║    │   charcoal 60% to transparent
│   ║                           ║    │
│   ║   Lighting that           ║    │ ← 42px, white, bold
│   ║   transforms spaces.      ║    │   Positioned 40% from top
│   ║                           ║    │
│   ║   Soluciones profesional- ║    │ ← 16px, stone, -20px margin
│   ║   es de iluminación LED   ║    │
│   ║                           ║    │
│   ║  ┌────────────────────┐   ║    │
│   ║  │ Ver productos   →  │   ║    │ ← Primary CTA, orange bg
│   ║  └────────────────────┘   ║    │
│   ║  ┌────────────────────┐   ║    │
│   ║  │ Solicitar cotizac. │   ║    │ ← Secondary, border only
│   ║  └────────────────────┘   ║    │
│   ║                           ║    │
│   ╚═══════════════════════════╝    │
│            ↓                        │ ← Scroll indicator
└─────────────────────────────────────┘
```

### Desktop Hero (1200px+)

```
┌───────────────────────────────────────────────────────────────┐
│  [Logo]           [Productos] [Proyectos] [Contacto]   [Menu] │
├───────────────────────────────────────────────────────────────┤
│                                                               │
│  ╔════════════════════════════════════════════════════════╗  │
│  ║                                                        ║  │
│  ║   [Full-width hero image, 85vh]                       ║  │
│  ║                                                        ║  │
│  ║   Lighting that                                       ║  │ ← 72px headline
│  ║   transforms spaces.                                  ║  │   Left-aligned
│  ║                                                        ║  │   32px from edge
│  ║   Soluciones profesionales de iluminación LED        ║  │
│  ║   para hogares, negocios y proyectos arquitectónicos.║  │
│  ║                                                        ║  │
│  ║   [Ver productos →]  [Solicitar cotización]          ║  │ ← Inline CTAs
│  ║                                                        ║  │
│  ║                                                        ║  │
│  ╚════════════════════════════════════════════════════════╝  │
│                              ↓                                │
└───────────────────────────────────────────────────────────────┘
```

---

## Component Architecture

```
app/
├── layout.tsx              # Root layout, fonts, metadata
├── page.tsx                # Homepage (assembles all sections)
├── productos/
│   ├── page.tsx            # Full catalog with filters
│   └── [slug]/
│       └── page.tsx        # Product detail pages (dynamic route)
│
components/
├── layout/
│   ├── Header.tsx          # Logo, nav, mobile menu
│   ├── Footer.tsx          # Contact, links, social
│   └── WhatsAppButton.tsx  # Floating CTA
├── home/
│   ├── Hero.tsx            # Hero with glow effect
│   ├── About.tsx
│   ├── FeaturedProducts.tsx
│   ├── DistributorCTA.tsx
│   ├── ProjectsGallery.tsx
│   ├── WhyMegaWatts.tsx
│   └── ContactSection.tsx
├── products/
│   ├── ProductCard.tsx     # Reusable card with hover glow
│   ├── ProductGrid.tsx     # Grid container
│   ├── ProductFilter.tsx   # Category filter pills
│   └── ProductDetail.tsx   # Full detail view component
├── ui/
│   ├── Button.tsx          # Primary/Secondary variants
│   ├── GlowEffect.tsx      # Reusable orange glow container
│   └── SectionTransition.tsx # Scroll-based luminance fade
│
data/
├── products.ts             # Typed product data array
└── projects.ts             # Project gallery data
│
config/
└── site.ts                 # WhatsApp, email, phone (PLACEHOLDERS)
│
public/
├── images/
│   ├── hero/               # Hero backgrounds
│   ├── products/           # Product photos (placeholders)
│   └── projects/           # Gallery photos (placeholders)
└── logo.svg                # Logo (to be added)
```

---

## Mobile-First Responsive Strategy

### Breakpoints
```css
sm:  640px   /* Large phones, small tablets */
md:  768px   /* Tablets, small laptops */
lg:  1024px  /* Desktops */
xl:  1280px  /* Large desktops */
2xl: 1536px  /* Ultra-wide */
```

### Layout Shifts by Breakpoint

**Navigation**
- Mobile: Hamburger menu, logo left, icon right
- md+: Horizontal nav, logo left, links center/right

**Hero**
- Mobile: Single column, headline 42px, full viewport height
- md+: Headline 72px, content max-width 800px, 85vh height

**Product Grid**
- Mobile: 1 column, full width cards
- sm: 2 columns
- lg: 3 columns
- xl: 4 columns

**About/Why Sections**
- Mobile: Single column, image stacked above text
- md+: Two-column grid (50/50 or 40/60)

**Projects Gallery**
- Mobile: 1 column, full-width photos
- sm: 2 columns masonry
- lg: 3 columns masonry

### Touch Targets & Mobile UX
- All buttons/links minimum 44x44px tap target
- Product cards: tap opens detail page (no hover state needed)
- Filters: horizontal scroll on mobile, sticky below header
- WhatsApp button: 56x56px, bottom-right fixed, 16px margin

---

## Signature "Lighting" Interactions

### Hero Glow Effect
**Mobile:** 
- Subtle radial gradient overlay (orange 15% opacity)
- Pulses gently on load (1.5s ease-in-out)
- Static position (no cursor tracking on mobile)

**Desktop:**
- Radial gradient follows cursor position
- Smooth transition (100-150ms)
- Respects `prefers-reduced-motion` (static glow if enabled)

### Product Card Glow
**Interaction:**
- Default: Clean white card, subtle shadow
- Hover/Focus: Orange glow appears behind card (20% opacity, 40px blur)
- Transition: 200ms ease-out
- Mobile: Tap shows brief glow flash (150ms) before navigating

### Section Transitions
- As viewport scrolls from dark (charcoal) to light (white) sections
- Background color lerps smoothly rather than snapping
- Implemented via `IntersectionObserver` + CSS custom properties
- Text color crossfades accordingly

### Reduced Motion
All glow effects, parallax, and animations respect:
```css
@media (prefers-reduced-motion: reduce) {
  /* Static glows, instant transitions, no cursor tracking */
}
```

---

## Content Structure

### Product Data Type
```typescript
interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'led' | 'decorative' | 'outdoor' | 'commercial' | 'industrial' | 'smart' | 'accessories';
  shortDescription: string;
  longDescription: string;
  features: string[];
  specs: {
    power?: string;
    voltage?: string;
    lumens?: string;
    colorTemp?: string;
    dimensions?: string;
    ip_rating?: string;
  };
  applications: string[];
  images: string[];
  isFeatured: boolean;
  isNew: boolean;
}
```

### Sample Products (Spanish, Realistic)
1. **Panel LED Ultra Slim 60x60cm** (led, commercial)
2. **Lámpara Colgante Esfera Cristal** (decorative)
3. **Reflector LED Exterior 100W** (outdoor)
4. **Downlight Empotrable 12W** (led)
5. **Tira LED RGB Smart WiFi 5m** (smart)
6. **Lámpara de Pie Moderna Arco** (decorative)
7. **Campana Industrial LED 150W** (industrial)
8. **Aplique de Pared Exterior Negro** (outdoor)
9. **Bombillo LED A60 9W Luz Cálida** (accessories)
10. **Riel con Focos Direccionables 3 Luces** (commercial)

---

## SEO & Accessibility Checklist

- [ ] Semantic HTML (h1-h6 hierarchy, nav, main, footer)
- [ ] All images have descriptive alt text (Spanish)
- [ ] Keyboard navigation works on all interactive elements
- [ ] Focus states visible with orange outline (3px solid --mw-orange)
- [ ] Color contrast: 
  - White on orange: 3.2:1 (AA for large text)
  - Stone on charcoal: 7.8:1 (AAA)
  - Orange on white: 3.4:1 (AA for large)
- [ ] Product pages have structured metadata (title, description, Open Graph)
- [ ] Mobile viewport meta tag set
- [ ] Lang attribute: `<html lang="es">`

---

## Next Steps

1. ✅ Design plan approved
2. Initialize Next.js project with TypeScript + Tailwind
3. Set up fonts (Space Grotesk, Inter from Google Fonts)
4. Build color/typography system in `tailwind.config.ts`
5. Create site config and product data files
6. Build components in order:
   - Header + WhatsApp button
   - Hero (with glow effect)
   - About
   - Featured Products
   - Product Catalog + Detail pages
   - Distributor CTA
   - Projects Gallery
   - Why MegaWatts
   - Footer
7. Test mobile-first on each section
8. Self-check: "Does this feel like a premium lighting solutions company?"

---

## Questions for Review

Before I start building, please confirm:

1. **Hero headline options** — which resonates more?
   - "Lighting that transforms spaces."
   - "Iluminación que transforma espacios."
   - "Soluciones de iluminación profesional."
   - (Or suggest your preferred headline)

2. **Navigation structure** — should "Productos" link to the catalog page or scroll to featured products on homepage?

3. **WhatsApp quote flow** — should the CTA open WhatsApp directly with a pre-filled message, or show a form first that then sends to WhatsApp?

4. **Projects gallery** — do you have specific project photos in mind (homes, restaurants, hotels, offices) or should I source high-quality placeholders?

5. **Anything else** about the design direction or color usage before I start coding?
