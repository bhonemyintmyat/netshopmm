import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductDetailPanel from "@/components/ProductDetailPanel";
import ProductCard from "@/components/ProductCard";
import { ArrowRightIcon, BoltIcon, ShieldCheckIcon } from "@/components/icons";
import { getProduct, isAvailable, products } from "@/data/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | NetShop MM`,
      description: product.shortDescription,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const available = isAvailable(product);
  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="hero-glow relative overflow-hidden">
        <div className="wrap relative py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-emerald hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/products" className="hover:text-emerald hover:underline">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-emerald/10 px-3 py-1 text-[0.78rem] font-extrabold tracking-[0.06em] text-emerald uppercase">
                  {product.category}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-[0.78rem] font-extrabold ${
                    available ? "bg-blue-badge text-blue-text" : "border border-line bg-ivory-soft text-[#6b5d2f]"
                  }`}
                >
                  {available ? "Available" : "Coming soon"}
                </span>
              </div>

              <h1 className="mt-4 text-[clamp(2rem,4.8vw,3rem)] font-extrabold tracking-tight">
                {product.name}
              </h1>
              <p className="mt-3 max-w-[38rem] text-[1.05rem] text-muted">{product.shortDescription}</p>

              {available ? (
                <ul className="mt-6 grid gap-2.5 text-[0.95rem] font-semibold text-ink-soft sm:grid-cols-2">
                  <li>Clear Kyat price before you pay</li>
                  <li>Duration and delivery shown up front</li>
                  <li>Warranty confirmed in chat</li>
                  <li>Setup help on phone and desktop</li>
                </ul>
              ) : (
                <p className="mt-6 rounded-xl border border-dashed border-line bg-ivory-soft/70 p-4 text-sm text-muted">
                  Not on sale yet. Supply, price, delivery type and warranty are still being confirmed —
                  ask us and we will reply when it is ready.
                </p>
              )}

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-card border border-line bg-paper p-5 shadow-soft">
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-emerald/10 text-emerald">
                    <ShieldCheckIcon width={21} height={21} />
                  </span>
                  <h2 className="text-[1rem] font-extrabold">Warranty</h2>
                  <p className="mt-1 text-sm text-muted">{product.warranty}</p>
                </div>
                <div className="rounded-card border border-line bg-paper p-5 shadow-soft">
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-emerald/10 text-emerald">
                    <BoltIcon width={21} height={21} />
                  </span>
                  <h2 className="text-[1rem] font-extrabold">Delivery</h2>
                  <p className="mt-1 text-sm text-muted">{product.delivery}</p>
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24">
              <ProductDetailPanel key={product.slug} product={product} />
            </aside>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="wrap">
          <div className="rounded-card border border-line bg-ivory-soft/70 p-6 sm:p-8">
            <h2 className="text-[1.35rem] font-extrabold">How ordering works</h2>
            <ol className="mt-4 grid gap-4 text-sm text-muted sm:grid-cols-3">
              <li className="flex gap-2.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-dark text-xs font-extrabold text-neon">
                  1
                </span>
                Pick a package above and open the order builder.
              </li>
              <li className="flex gap-2.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-dark text-xs font-extrabold text-neon">
                  2
                </span>
                Copy the ready-made Burmese message into Messenger or Telegram.
              </li>
              <li className="flex gap-2.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-dark text-xs font-extrabold text-neon">
                  3
                </span>
                Confirm price and warranty in chat, pay with KPay or WavePay, then receive delivery.
              </li>
            </ol>
            <Link
              href={`/?product=${product.slug}#order`}
              className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-emerald hover:underline"
            >
              Open the order builder
              <ArrowRightIcon width={16} height={16} />
            </Link>
          </div>

          <div className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-[1.35rem] font-extrabold">More from NetShop MM</h2>
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center py-2 text-sm font-bold text-emerald hover:underline"
              >
                View all products
              </Link>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
