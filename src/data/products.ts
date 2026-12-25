export type ProductPackage = {
  label: string;
  duration: string;
  priceKs: number;
  note?: string;
  bestValue?: boolean;
};

export type ProductCategory = "VPN" | "AI" | "Creator" | "Music" | "Study" | "Streaming";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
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
    shortDescription:
      "Outline / V2Ray VPN with Singapore low-ping server for games, Facebook, YouTube, and daily use.",
    warranty: "Setup help included. Message us if connection issues happen.",
    delivery: "Fast delivery after payment confirmation.",
    packages: [
      { label: "1 Month", duration: "1 month", priceKs: 5000 },
      { label: "3 Months", duration: "3 months", priceKs: 13000, note: "Popular" },
      {
        label: "6 Months",
        duration: "6 months",
        priceKs: 24000,
        note: "Best value",
        bestValue: true,
      },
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
    slug: "chatgpt-plus",
    name: "ChatGPT PLUS",
    category: "AI",
    status: "available",
    shortDescription: "ChatGPT Plus on your own mail for 1 month. Unlock GPT 6.3 Astra and Skydive",
    warranty: "Full warranty claimed by NetShop MM. Confirm details before payment.",
    delivery: "Fast delivery after payment confirmation.",
    packages: [
      { label: "Own Mail - 1 Month", duration: "1 Month", priceKs: 125000, note: "Best value", bestValue: true },
      { label: "Shared Account - 1 Month", duration: "1 Month", priceKs: 30000 },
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
    slug: "zoom-premium",
    name: "Zoom Premium",
    category: "Study",
    status: "available",
    shortDescription: "Own Mail Zoom Premium account with unlimited meeting duration, HD video, cloud recording, and up to 100 participants for work, online classes, and daily meetings.",
    warranty: "28 Days Warranty",
    delivery: "2 - 3 Hours after payment confirmation.",
    packages: [
      { label: "28 Days", duration: "28 Days", priceKs: 25000, note: "Best value", bestValue: true },
    ],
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

export const categories: Array<ProductCategory | "All"> = [
  "All",
  "VPN",
  "AI",
  "Creator",
  "Music",
  "Study",
  "Streaming",
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function isAvailable(product: Product): boolean {
  return product.status === "available" && product.packages.length > 0;
}
