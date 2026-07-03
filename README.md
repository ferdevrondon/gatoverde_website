# Gato Verde

> Bienestar — Naturaleza — Equilibrio

Gato Verde is the official website for **Gato Verde**, a natural wellness business based in Mexico City offering therapeutic massage services and herbal/natural products. The site is a single-page marketing site where all interactions funnel to WhatsApp for bookings and inquiries.

## Services

- **Therapeutic Massages** — 8 massage types including cupping therapy, wood therapy, Muisca massage, reflexology, deep tissue, aromatherapy, relaxing massage, and focused back massage. Sessions from 60 min.
- **Natural Products** — 15 products including herbal tinctures, Chinese microdoses, herbal balm (Pomada Gato Verde), chilcuague root, anxiety drops, psilocybin microdoses, CBD, kombucha, and more.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| UI | React 19 |
| Styling | Tailwind CSS v4 |
| Fonts | Google Fonts (Fraunces) + custom Fishfinger display font |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles, Tailwind config, font-face
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Home page (composes all sections)
├── components/
│   ├── TopMenu.tsx          # Sticky navigation bar
│   ├── HeroSection.tsx      # Hero banner with CTAs
│   ├── MassageSection.tsx   # Massage catalog grid
│   ├── ProductsSection.tsx  # Products catalog grid
│   ├── ProductCard.tsx      # Reusable card component
│   ├── BenefitsSection.tsx  # "Why Gato Verde" section
│   ├── ContactSection.tsx   # Contact info + embedded map
│   └── WhatsAppButton.tsx   # Reusable WhatsApp CTA
├── data/
│   ├── massage.tsx          # Massage catalog data (8 items)
│   └── products.tsx         # Product catalog data (15 items)
└── fonts/
    ├── fishfinger_font.ttf  # Custom brand font
    └── fonts.ts             # Google Font imports
public/
├── img/                     # Site images
├── logo.ico                 # Favicon
└── logo.svg                 # SVG logo
```

## Business Info

- **Location:** Mexico City (Central)
- **Hours:** Monday–Saturday, 9:00 AM – 8:00 PM
- **WhatsApp:** [+52 55 2752 2093](https://wa.me/525527522093)
- **Instagram:** [@miaugatoverde](https://instagram.com/miaugatoverde)
