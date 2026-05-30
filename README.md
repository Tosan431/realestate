# Lumen Estates

An editorial, award-aesthetic real estate landing page built with Next.js 14,
Tailwind, Framer Motion and Lenis.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with a custom palette and Poppins typographic system
- **Framer Motion** for scroll/entrance choreography
- **Lenis** for site-wide smooth scrolling
- **next/font** loading Poppins (400/500/600/700, normal + italic)
- **next/image** with Unsplash remote patterns

## Get started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Structure

```
app/
  layout.tsx        # root layout, Poppins font, SmoothScroll provider
  page.tsx          # composes the landing sections
  globals.css       # design tokens, base/layer utilities, reduced-motion
components/
  Navbar.tsx        # sticky, transparent → solid on scroll, mobile sheet
  Hero.tsx          # parallax bg, word-by-word headline reveal, search bar
  SearchBar.tsx     # location / type / price + submit
  Marquee.tsx       # animated press-mention band
  PropertyCard.tsx  # image-zoom + lift + accent line on hover
  ListingsGrid.tsx  # asymmetric editorial grid
  StatsCounter.tsx  # animated number counters on scroll
  About.tsx         # split layout with parallax image & floating badge
  AgentCard.tsx     # grayscale → color hover + slide-up contact panel
  AgentsGrid.tsx
  TestimonialSlider.tsx  # autoplay + manual nav, AnimatePresence
  CTASection.tsx    # blue→brown gradient panel with dual CTAs
  Footer.tsx        # oversized brandmark, newsletter, columns, socials
  SmoothScroll.tsx  # Lenis provider w/ anchor-link interception
  Reveal.tsx        # shared scroll-reveal primitives
data/
  listings.ts agents.ts testimonials.ts stats.ts
lib/
  utils.ts          # cn(), formatPrice()
```

## Design tokens

| Token       | Hex       | Use                         |
| ----------- | --------- | --------------------------- |
| `brand`     | `#14366E` | Primary, CTAs, headings     |
| `accent`    | `#7A5230` | Underlines, hover, tags     |
| `cream`     | `#FAF8F4` | Page background             |
| `card`      | `#FFFFFF` | Cards                       |
| `ink`       | `#1A1A1A` | Body text                   |

Display type uses `text-display-1/2/3` clamp scales defined in
[tailwind.config.ts](tailwind.config.ts).

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`).
- All decorative motion is gated on `prefers-reduced-motion`.
- Focus-visible rings, alt text on every image, keyboard-reachable mobile menu.
