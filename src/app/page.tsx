import Link from "next/link";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import ProductCatalog from "@/components/ProductCatalog";
import SectionHeading from "@/components/SectionHeading";
import WhyNetShop from "@/components/WhyNetShop";
import HowToOrder from "@/components/HowToOrder";
import OrderMessageBuilderSection from "@/components/OrderMessageBuilder";
import FAQ from "@/components/FAQ";
import { ArrowRightIcon } from "@/components/icons";
import T from "@/i18n/T";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />

      <section id="products" className="py-16 md:py-20">
        <div className="wrap">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={<T k="k25" />}
              title={<T k="k26" />}
              description={<T k="k27" />}
            />
            <Link
              href="/products"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start text-sm font-bold text-emerald hover:underline md:self-auto md:pb-2"
            >
              <T k="k28" />
              <ArrowRightIcon width={16} height={16} />
            </Link>
          </div>

          <div className="mt-8">
            <ProductCatalog />
          </div>
        </div>
      </section>

      <WhyNetShop />
      <HowToOrder />

      <section id="order" className="pb-16 md:pb-20">
        <div className="wrap">
          <OrderMessageBuilderSection />
        </div>
      </section>

      <FAQ />
    </>
  );
}
