import type { Metadata, Viewport } from "next";
import { Noto_Sans_Myanmar, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import FooterCTA from "@/components/FooterCTA";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import T from "@/i18n/T";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const myanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  variable: "--font-myanmar",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NetShop MM — Digital Products Myanmar",
    template: "%s | NetShop MM",
  },
  description:
    "VPN, Muse AI Token, and digital subscriptions in Myanmar with clear price, warranty, and fast delivery.",
  applicationName: "NetShop MM",
  keywords: [
    "NetShop MM",
    "VPN Myanmar",
    "Muse AI Token",
    "digital subscriptions Myanmar",
    "Outline VPN",
    "V2Ray Myanmar",
  ],
  icons: {
    icon: "/logo-mark.png",
    shortcut: "/logo-mark.png",
    apple: "/logo-mark.png",
  },
  openGraph: {
    type: "website",
    siteName: "NetShop MM",
    title: "NetShop MM — Digital Products Myanmar",
    description:
      "VPN, Muse AI Token, and digital subscriptions in Myanmar with clear price, warranty, and fast delivery.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f3ea",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${jakarta.variable} ${myanmar.variable}`}>
      <body>
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:rounded-full focus:bg-dark focus:px-5 focus:py-3 focus:font-bold focus:text-neon"
          >
            <T k="k99" />
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <FooterCTA />
        </LanguageProvider>
      </body>
    </html>
  );
}
