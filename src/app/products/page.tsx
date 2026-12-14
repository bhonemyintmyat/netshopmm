import type { Metadata } from "next";
import Link from "next/link";
import ProductCatalog from "@/components/ProductCatalog";
import SectionHeading from "@/components/SectionHeading";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Products",
  description:
    "VPN Singapore, Muse AI Token and upcoming digital subscriptions for Myanmar. Clear Kyat prices, duration, delivery and warranty.",
};

export default function ProductsPage() {
  return (
    <>
      <section id="products" className="hero-glow relative overflow-hidden">
        <div className="wrap relative py-12 md:py-16">
          <SectionHeading
            as="h1"
            eyebrow="ALL PRODUCTS"
            title="Digital subscriptions, clear prices"
            description="Filter by category and switch packages to see the exact Kyat price, duration and warranty note. Products marked “Coming soon” are not on sale yet."
          />
          <p className="mt-4 text-sm font-semibold text-muted">
            Not sure what fits?{" "}
            <Link href="/#order" className="text-emerald underline underline-offset-4 hover:text-emerald-deep">
              Build a question in the order builder
            </Link>
            .
          </p>
        </div>
      </section>

      <TrustStrip />

      <section className="py-12 md:py-16">
        <div className="wrap">
          <ProductCatalog />
        </div>
      </section>
    </>
  );
}
