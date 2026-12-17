"use client";

import Link from "next/link";
import { useState } from "react";
import ProductCard from "./ProductCard";
import { categories, products, type ProductCategory } from "@/data/products";
import { useLanguage } from "@/i18n/LanguageProvider";

type Filter = ProductCategory | "All";

export default function ProductCatalog() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("All");

  const visible = filter === "All" ? products : products.filter((product) => product.category === filter);
  const featuredSlug = filter === "All" ? "vpn-singapore" : null;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("k103")}>
        {categories.map((category) => {
          const active = filter === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(category)}
              className={`min-h-11 rounded-full border px-5 py-2 text-[0.92rem] font-bold transition-colors ${
                active
                  ? "border-dark bg-dark text-neon shadow-[0_0_18px_rgba(163,230,53,0.22)]"
                  : "border-line bg-transparent text-muted hover:border-emerald hover:text-emerald"
              }`}
            >
              {category === "All" ? t("k104") : category}
            </button>
          );
        })}
        <p className="ml-auto hidden text-sm font-semibold text-muted sm:block" role="status">
          {visible.length} {t(visible.length === 1 ? "k105" : "k106")}
        </p>
      </div>

      {visible.length > 0 ? (
        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              featured={product.slug === featuredSlug}
            />
          ))}
        </div>
      ) : (
        <div className="mt-7 rounded-card border border-dashed border-line bg-ivory-soft/60 p-10 text-center">
          <p className="text-lg font-bold text-ink">{t("k107")}</p>
          <p className="mt-2 text-sm text-muted">{t("k108")}</p>
          <Link
            href="/#order"
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-emerald px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-deep"
          >
            {t("k109")}
          </Link>
        </div>
      )}
    </div>
  );
}
