"use client";

import Link from "next/link";
import { useState } from "react";
import PackageToggle from "./PackageToggle";
import { ArrowRightIcon, BoltIcon, ShieldCheckIcon } from "./icons";
import { usePackageText, useProductText } from "./ProductCopy";
import { formatPrice } from "@/lib/formatPrice";
import { isAvailable, type Product } from "@/data/products";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function ProductDetailPanel({ product }: { product: Product }) {
  const { t } = useLanguage();
  const copy = useProductText(product);
  const available = isAvailable(product);
  const defaultIndex = Math.max(
    0,
    product.packages.findIndex((item) => item.bestValue),
  );
  const [selected, setSelected] = useState(defaultIndex);
  const pack = product.packages[selected];
  const packText = usePackageText(pack ?? { label: "", duration: "", priceKs: 0 });

  if (!available || !pack) {
    return (
      <div className="rounded-card border border-dashed border-line bg-ivory-soft/60 p-6">
        <p className="inline-block rounded-full border border-line bg-paper px-3 py-1 text-xs font-extrabold tracking-wide text-[#6b5d2f] uppercase">
          {t("k39")}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{t("k124")}</p>
        <Link href={`/?product=${product.slug}#order`} className="btn btn-ghost mt-5 w-full">
          {t("k111")}
          <ArrowRightIcon width={17} height={17} />
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-card border border-line bg-paper p-6 shadow-soft">
      <p className="text-sm font-bold text-ink">{t("k125")}</p>

      <div className="mt-3">
        <PackageToggle
          packages={product.packages}
          value={selected}
          onChange={setSelected}
          idPrefix={`detail-${product.slug}`}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-line pt-5">
        <span className="text-[2rem] font-extrabold tracking-tight text-ink">
          {formatPrice(pack.priceKs)}
        </span>
        <span className="text-sm font-semibold text-muted">{packText.duration}</span>
        {packText.note ? (
          <span className="rounded-full bg-orange/10 px-2.5 py-1 text-[0.72rem] font-extrabold text-[#92400e]">
            {packText.note}
          </span>
        ) : null}
      </div>

      <Link
        href={`/?product=${product.slug}&package=${selected}#order`}
        className="btn btn-order mt-5 w-full"
      >
        {t("k34")}
        <ArrowRightIcon width={17} height={17} />
      </Link>

      <div className="mt-4 space-y-2 text-sm text-muted">
        <p className="flex items-start gap-2">
          <ShieldCheckIcon width={16} height={16} className="mt-1 shrink-0 text-emerald" />
          {copy.warranty}
        </p>
        <p className="flex items-start gap-2">
          <BoltIcon width={16} height={16} className="mt-1 shrink-0 text-emerald" />
          {copy.delivery}
        </p>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">{t("k126")}</p>
    </div>
  );
}
