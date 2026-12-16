# NetShop MM

Digital subscription storefront for the Myanmar market — Singapore VPN, Muse AI
Token and upcoming digital products. Clear Kyat prices, stated warranty, fast
delivery and a copy-ready order message.

Built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4**.

## Run locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Lint:

```bash
npm run lint
```

## Structure

```
src/
  app/
    layout.tsx              fonts, metadata, navbar + footer shell
    page.tsx                home: hero → products → why → how → builder → FAQ
    products/page.tsx       full catalog
    products/[slug]/page.tsx product detail (static params + metadata)
    faq/page.tsx            FAQ page
    not-found.tsx           404
    globals.css             Tailwind theme, design tokens, base styles
  components/
    Navbar, Hero, TrustStrip, ProductCatalog, ProductCard, PackageToggle,
    WhyNetShop, HowToOrder, OrderMessageBuilder, ProductDetailPanel, FAQ,
    FooterCTA, SectionHeading, icons
  data/products.ts          products, packages, prices, warranty, delivery
  lib/formatPrice.ts        Kyat formatting
  lib/orderMessage.ts       Burmese order-message builder
public/
  hero-shield.jpg           hero artwork
  logo-mark.png             cropped brand mark (navbar + favicon)
  logo.jpg                  original logo source image
```

All product pages are statically generated with `generateStaticParams`.

## Editing products and prices

Everything lives in `src/data/products.ts` — one object per product:

```ts
{
  slug: "vpn-singapore",
  name: "VPN Singapore",
  category: "VPN",
  status: "available",
  shortDescription: "...",
  warranty: "...",
  delivery: "...",
  packages: [
    { label: "1 Month", duration: "1 month", priceKs: 5000 },
    { label: "3 Months", duration: "3 months", priceKs: 13000, note: "Popular" },
    { label: "6 Months", duration: "6 months", priceKs: 24000, note: "Best value", bestValue: true },
  ],
}
```

- `bestValue: true` selects that package by default on cards and detail pages.
- `note` renders the badge (`Popular`, `Best value`, …).
- `status: "coming-soon"` hides pricing and order actions and shows an inquiry CTA.
- A coming-soon product must keep `packages: []` until supply, price, delivery
  type and warranty are confirmed.

## Contact links

Messenger / Telegram / Facebook buttons read their URLs from
`src/config/site.ts`:

```ts
export const siteConfig = {
  name: "Contacts",
  links: {
    messenger: "https://www.facebook.com/share/...",
    telegram: "https://t.me/...",
    tiktok: "",
  },
};
```

When a link is left empty (`""`), the matching button renders disabled with a
"link will be added soon" tooltip. The links are compiled into the page, so no
dashboard environment variables are needed on the host — commit and redeploy.
The order-message builder always works and copies the Burmese message to the
clipboard so it can be pasted into any chat.

## Design notes

- Ivory-first with dark-neon sections, emerald brand color, neon lime accents,
  orange only for the primary order action.
- Fonts: Plus Jakarta Sans (Latin) + Noto Sans Myanmar (Burmese) via
  `next/font/google`.
- Mobile-first: 44px tap targets, stacked hero CTAs, full-width order actions.
- Source order in `layout.tsx`: skip link → sticky navbar → page → footer CTA.

## Deploying

Deploy the repository to Vercel (or any Next.js host). No build configuration is
required beyond the included `next.config.ts`. Contact links are bundled from
`src/config/site.ts`, so no host environment variables are required.
