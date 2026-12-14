# NetShop MM — Next.js React Website Build Guide

## Goal
Build a fast, mobile-first digital subscription store website for **NetShop MM**.

Design direction: **Ivory White mixed with Dark Neon**.

- Ivory white base for trust, clarity, and readability
- Dark neon sections for product focus, gaming/AI energy, and premium contrast
- Emerald green as the main brand color
- Neon lime only as an accent on dark sections
- Orange only for the main order CTA
- Blue only for small trust badges

The website should help visitors:
1. Understand what NetShop MM sells
2. See clear prices, durations, and warranty notes
3. Choose a product/package
4. Copy a ready-to-send order message
5. Contact NetShop MM through Messenger or Telegram

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Vercel deployment
- Optional later: Supabase for orders/products/admin

## Project Setup

```bash
npx create-next-app@latest netshop-mm --typescript --tailwind --eslint --app --src-dir
cd netshop-mm
npm run dev
```

## Folder Structure

```txt
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    products/
      page.tsx
      [slug]/
        page.tsx
    faq/
      page.tsx
  components/
    Navbar.tsx
    Hero.tsx
    TrustStrip.tsx
    ProductCatalog.tsx
    ProductCard.tsx
    PackageToggle.tsx
    WhyNetShop.tsx
    HowToOrder.tsx
    OrderMessageBuilder.tsx
    FAQ.tsx
    FooterCTA.tsx
  data/
    products.ts
  lib/
    formatPrice.ts
    orderMessage.ts
public/
  logo.png
  products/
    vpn.png
    muse-token.png
```

## Design Tokens

Add these colors to Tailwind config or CSS variables.

```css
:root {
  --ivory: #f7f3ea;
  --ivory-soft: #fffaf0;
  --emerald: #064e3b;
  --emerald-bright: #00a86b;
  --dark: #050a08;
  --dark-card: #0d1a14;
  --neon: #a3e635;
  --orange: #f97316;
  --blue-badge: #dbeafe;
  --blue-text: #1d4ed8;
  --text: #10231c;
  --muted: #5b6b63;
}
```

## Typography

Recommended fonts:

- English: Inter or Plus Jakarta Sans
- Myanmar: Noto Sans Myanmar or Pyidaungsu

Use `next/font/google` for Inter / Plus Jakarta Sans / Noto Sans Myanmar.

Headline style:
- Large, bold, short lines
- One emerald keyword
- No long paragraphs in hero

Example hero headline:

```txt
Digital products,
clear price,
trusted delivery.
```

## Product Data

Create `src/data/products.ts`.

```ts
export type ProductPackage = {
  label: string;
  duration: string;
  priceKs: number;
  note?: string;
  bestValue?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  category: "VPN" | "AI" | "Creator" | "Music" | "Study" | "Streaming";
  status: "available" | "coming-soon";
  shortDescription: string;
  warranty: string;
  delivery: string;
  packages: ProductPackage[];
};

export const products: Product[] = [
  {
    slug: "vpn-singapore",
    name: "VPN Singapore",
    category: "VPN",
    status: "available",
    shortDescription: "Outline / V2Ray VPN with Singapore low-ping server for games, Facebook, YouTube, and daily use.",
    warranty: "Setup help included. Message us if connection issues happen.",
    delivery: "Fast delivery after payment confirmation.",
    packages: [
      { label: "1 Month", duration: "1 month", priceKs: 5000 },
      { label: "3 Months", duration: "3 months", priceKs: 13000, note: "Popular" },
      { label: "6 Months", duration: "6 months", priceKs: 24000, note: "Best value", bestValue: true },
    ],
  },
  {
    slug: "muse-ai-token",
    name: "Muse AI Token",
    category: "AI",
    status: "available",
    shortDescription: "Muse AI token top-up into your account. Usable until used up.",
    warranty: "Full warranty claimed by NetShop MM. Confirm details before payment.",
    delivery: "Instant top-up after payment confirmation.",
    packages: [
      { label: "1B Token", duration: "Until used up", priceKs: 1500 },
      { label: "4B Token", duration: "Until used up", priceKs: 4000, note: "Best value", bestValue: true },
    ],
  },
  {
    slug: "canva-pro",
    name: "Canva Pro",
    category: "Creator",
    status: "coming-soon",
    shortDescription: "Design tool subscription. Coming soon.",
    warranty: "To be confirmed before launch.",
    delivery: "Coming soon.",
    packages: [],
  },
  {
    slug: "spotify-premium",
    name: "Spotify Premium",
    category: "Music",
    status: "coming-soon",
    shortDescription: "Music subscription. Coming soon.",
    warranty: "To be confirmed before launch.",
    delivery: "Coming soon.",
    packages: [],
  },
  {
    slug: "youtube-premium",
    name: "YouTube Premium",
    category: "Streaming",
    status: "coming-soon",
    shortDescription: "Ad-free YouTube subscription. Coming soon.",
    warranty: "To be confirmed before launch.",
    delivery: "Coming soon.",
    packages: [],
  },
  {
    slug: "telegram-premium",
    name: "Telegram Premium",
    category: "Creator",
    status: "coming-soon",
    shortDescription: "Telegram Premium subscription. Coming soon.",
    warranty: "To be confirmed before launch.",
    delivery: "Coming soon.",
    packages: [],
  },
  {
    slug: "capcut-pro",
    name: "CapCut Pro",
    category: "Creator",
    status: "coming-soon",
    shortDescription: "Video editing subscription. Coming soon.",
    warranty: "To be confirmed before launch.",
    delivery: "Coming soon.",
    packages: [],
  },
  {
    slug: "duolingo-super",
    name: "Duolingo Super",
    category: "Study",
    status: "coming-soon",
    shortDescription: "Language learning subscription. Coming soon.",
    warranty: "To be confirmed before launch.",
    delivery: "Coming soon.",
    packages: [],
  },
];
```

Important rule: do not present coming-soon products as available for sale until supply, price, delivery type, and warranty are confirmed.

## Homepage Sections

### 1. Navbar
- Logo: NETSHOP MM
- Links: Products, Why Us, How to Order, FAQ
- CTA button: Message to Order

### 2. Hero — Ivory White
Layout:
- Left: badge, headline, short description, CTA buttons, trust points
- Right: dark neon product panel with shield / AI token visual

Copy:

```txt
Trusted Digital Shop

Digital products,
clear price,
trusted delivery.

VPN, Muse AI Token, creator tools, music, and study subscriptions for Myanmar users — with clear warranty and fast Messenger support.

[Message to Order] [View Products]
```

Trust points:
- Clear price
- Fast delivery
- Warranty stated per product
- Setup help

### 3. Trust Strip — Dark Neon
Dark background, neon accent.

Items:
- Singapore low-ping VPN
- Instant Muse AI Token top-up
- KPay / WavePay
- Messenger support

### 4. Product Catalog — Ivory White
Features:
- Category filter: All, VPN, AI, Creator, Music, Study, Streaming
- Product cards
- Package toggle changes price
- Available products have order button
- Coming-soon products are disabled / marked clearly

Product card must show:
- Product name
- Short description
- Package options
- Price in Ks
- Duration
- Warranty short note
- Delivery note
- CTA

### 5. Why NetShop MM — Dark Neon
Cards:
- Clear Price
- Warranty
- Fast Delivery
- Setup Help

### 6. How to Order — Ivory White
Steps:
1. Choose a product
2. Message NetShop MM on Messenger or Telegram
3. Pay with KPay or WavePay
4. Receive delivery and setup help

### 7. Order Message Builder
User selects:
- Product
- Package
- Device / account note
- Payment method

Generated Burmese message example:

```txt
မင်္ဂလာပါ NetShop MM၊ ကျွန်တော် VPN Singapore 3 Months package ယူချင်ပါတယ်။
ဈေးနှုန်း 13,000 Ks မှန်ပါသလား။
Device က Android ပါ။
Payment က KPay နဲ့ ချေပါမယ်။
```

Buttons:
- Copy message
- Open Messenger
- Open Telegram

Do not invent Messenger/Telegram links. Add real links only when provided.

### 8. FAQ
Questions:
- How do I order?
- Which payment methods are accepted?
- How fast is delivery?
- What warranty do I get?
- Can I ask before buying?
- Are coming-soon products available now?

Answer for coming-soon: No. They will be announced when supply and warranty are confirmed.

### 9. Footer CTA — Dark Neon
Copy:

```txt
ဘာပဲလိုလို လိုချင်တာ အကုန် ဒီဆိုင်မှာရပြီနော် 🫵
```

Buttons:
- Messenger
- Telegram
- Facebook Page

## Component Notes

### ProductCard
- Client component if package toggle is interactive
- Selected package state with `useState`
- Price formatting with `toLocaleString()`
- Best-value badge
- Coming-soon state must not show fake price

### ProductCatalog
- Client component for filtering
- Filter buttons
- Empty state if no products match

### OrderMessageBuilder
- Client component
- Build message from selected product/package/payment/device
- Copy to clipboard with `navigator.clipboard.writeText`
- Show success message after copy

## SEO Metadata

In `src/app/layout.tsx`:

```ts
export const metadata = {
  title: "NetShop MM — Digital Products Myanmar",
  description: "VPN, Muse AI Token, and digital subscriptions in Myanmar with clear price, warranty, and fast delivery.",
};
```

## Accessibility
- Buttons must be real `<button>` or `<a>`
- Color contrast must pass on ivory and dark sections
- Mobile tap targets at least 44px
- Product prices must be readable without zoom
- Do not hide warranty/delivery notes in tiny text

## Performance
- Use static generation where possible
- Optimize images with `next/image`
- Avoid heavy animation libraries at first
- Keep homepage fast on mobile data

## Deployment

Deploy to Vercel:

```bash
npm run build
```

Then connect the GitHub repo to Vercel.

Environment variables later, if needed:

```txt
NEXT_PUBLIC_MESSENGER_URL=
NEXT_PUBLIC_TELEGRAM_URL=
NEXT_PUBLIC_FACEBOOK_URL=
```

## Build Order

1. Create Next.js project
2. Add design tokens and fonts
3. Add product data
4. Build Navbar + Hero
5. Build Trust Strip
6. Build Product Catalog + Product Card
7. Build Why NetShop MM dark neon section
8. Build How to Order
9. Build Order Message Builder
10. Build FAQ + Footer CTA
11. Test mobile layout
12. Deploy to Vercel
13. Add real Messenger/Telegram links
14. Add analytics later

## Future Features

- Admin panel for products/prices
- Order form saved to Supabase
- Payment screenshot upload
- Customer order status page
- Product detail pages
- Telegram catalog sync
- Facebook post generator
- Expiry reminder system
- Bundle offers: Gamer Pack, Creator Pack, Student Pack

## Rules

- Never publish a product as available before supply is confirmed.
- Always show price, duration, delivery type, and warranty clearly.
- Do not promise lifetime/full warranty unless supplier support is confirmed in writing.
- Keep the design ivory-first, dark-neon second.
- Mobile-first always.
