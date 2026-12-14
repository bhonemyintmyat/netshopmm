"use client";

import Link from "next/link";
import { useState } from "react";
import PackageToggle from "./PackageToggle";
import { ArrowRightIcon, BoltIcon, ShieldCheckIcon } from "./icons";
import { formatPrice } from "@/lib/formatPrice";
import { isAvailable, type Product } from "@/data/products";

export default function ProductDetailPanel({ product }: { product: Product }) {
  const available = isAvailable(product);
  const defaultIndex = Math.max(
    0,
    product.packages.findIndex((item) => item.bestValue),
  );
  const [selected, setSelected] = useState(defaultIndex);
  const pack = product.packages[selected];

  if (!available || !pack) {
    return (
      <div className="rounded-card border border-dashed border-line bg-ivory-soft/60 p-6">
        <p className="inline-block rounded-full border border-line bg-paper px-3 py-1 text-xs font-extrabold tracking-wide text-[#6b5d2f]">
          COMING SOON
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          This product is not on sale yet. It will be announced only after supply, price, delivery
          type and warranty are confirmed.
        </p>
        <Link href={`/?product=${product.slug}#order`} className="btn btn-ghost mt-5 w-full">
          Ask about availability
          <ArrowRightIcon width={17} height={17} />
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-card border border-line bg-paper p-6 shadow-soft">
      <p className="text-sm font-bold text-ink">Choose a package</p>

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
        <span className="text-sm font-semibold text-muted">{pack.duration}</span>
        {pack.note ? (
          <span className="rounded-full bg-orange/10 px-2.5 py-1 text-[0.72rem] font-extrabold text-[#92400e]">
            {pack.note}
          </span>
        ) : null}
      </div>

      <Link
        href={`/?product=${product.slug}&package=${selected}#order`}
        className="btn btn-order mt-5 w-full"
      >
        Order this package
        <ArrowRightIcon width={17} height={17} />
      </Link>

      <div className="mt-4 space-y-2 text-sm text-muted">
        <p className="flex items-start gap-2">
          <ShieldCheckIcon width={16} height={16} className="mt-1 shrink-0 text-emerald" />
          {product.warranty}
        </p>
        <p className="flex items-start gap-2">
          <BoltIcon width={16} height={16} className="mt-1 shrink-0 text-emerald" />
          {product.delivery}
        </p>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        The order button opens a ready-made message. Price, warranty and payment are confirmed in chat
        before you transfer.
      </p>
    </div>
  );
}
