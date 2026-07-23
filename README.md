# MegaWatts — Premium Lighting Brand Website

A modern, mobile-first marketing website for MegaWatts, a professional LED lighting solutions company based in Honduras.

## Features

- **Premium Design**: Modern, clean design with signature lighting-themed interactions
- **Mobile-First**: Optimized for mobile devices with responsive layouts
- **Product Catalog**: Comprehensive product showcase with filtering by category
- **Spanish Language**: Fully localized for the Honduras market
- **SEO Optimized**: Proper meta tags, semantic HTML, and structured data
- **Performance**: Built with Next.js 14 for optimal performance

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Space Grotesk (display), Inter (body)
- **Icons**: Heroicons (inline SVG)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Global styles
│   ├── not-found.tsx        # 404 page
│   └── productos/           # Product pages
│       ├── page.tsx         # Catalog page
│       └── [slug]/          # Dynamic product detail pages
│
├── components/
│   ├── layout/              # Header, Footer, WhatsApp button
│   ├── home/                # Homepage sections
│   ├── products/            # Product components
│   └── ui/                  # Reusable UI components
│
├── config/
│   └── site.ts              # Site configuration (contact info, etc.)
│
├── data/
│   ├── products.ts          # Product data
│   └── projects.ts          # Project gallery data
│
└── public/
    └── images/              # Product and project images
```

## Configuration

### Contact Information

All contact information is stored in `config/site.ts` and is currently set to **PLACEHOLDER** values:

- WhatsApp number
- Phone number
- Email address
- Physical address
- Social media URLs

**Important**: Update these values with real contact information before deployment.

### Product Data

Product data is stored in `data/products.ts`. The structure is ready for CMS integration or can be updated directly in the TypeScript file.

Each product includes:
- Basic info (name, description, category)
- Technical specifications
- Features list
- Applications
- Images (currently placeholder paths)

### Project Gallery

Project showcase data is in `data/projects.ts`. Update with real project photos and descriptions.

## Brand Colors

- Primary Orange: `#FF5A1F`
- Ember: `#C4390B`
- Charcoal: `#16151A`
- Black: `#0A0A0C`
- White: `#FAFAF8`
- Stone: `#C9C6BE`

## Design Principles

1. **Mobile-First**: All sections designed for mobile, then enhanced for desktop
2. **Lighting as Interaction**: Signature glow effects on hero and product cards
3. **Premium, Not Generic**: Deliberate color usage, generous whitespace
4. **Accessibility**: Keyboard navigation, focus states, sufficient contrast
5. **Performance**: Optimized images, lazy loading, minimal JavaScript

## Future Enhancements

- [ ] Add real product photography
- [ ] Add real project photography
- [ ] Add logo (coming soon)
- [ ] Integrate CMS (Sanity/Contentful)
- [ ] Add search functionality
- [ ] Add product comparison feature
- [ ] Add wishlist/favorites
- [ ] Implement contact form with email service
- [ ] Add blog/resources section
- [ ] Multi-language support (English/Spanish toggle)

## License

Private - All rights reserved by MegaWatts

---

Built with ⚡ by Cursor