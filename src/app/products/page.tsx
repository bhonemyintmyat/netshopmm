import type { Metadata } from "next";
import Link from "next/link";
import ProductCatalog from "@/components/ProductCatalog";
import SectionHeading from "@/components/SectionHeading";
import TrustStrip from "@/components/TrustStrip";
import T from "@/i18n/T";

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
            eyebrow={<T k="k179" />}
            title={<T k="k180" />}
            description={<T k="k181" />}
          />
          <p className="mt-4 text-sm font-semibold text-muted">
            <T k="k182" />{" "}
            <Link href="/#order" className="text-emerald underline underline-offset-4 hover:text-emerald-deep">
              <T k="k183" />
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
