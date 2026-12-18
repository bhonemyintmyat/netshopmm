"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import PackageToggle from "./PackageToggle";
import { ArrowRightIcon, BoltIcon, ShieldCheckIcon } from "./icons";
import { usePackageText, useProductText } from "./ProductCopy";
import { formatPrice } from "@/lib/formatPrice";
import { isAvailable, type Product, type ProductCategory } from "@/data/products";
import { useLanguage } from "@/i18n/LanguageProvider";

const categoryVisual: Record<ProductCategory, { initials: string; gradient: string }> = {
  VPN: { initials: "V", gradient: "bg-[linear-gradient(145deg,#0a7a54,#04382a)]" },
  AI: { initials: "M", gradient: "bg-[linear-gradient(145deg,#38bdf8,#2563eb)]" },
  Creator: { initials: "C", gradient: "bg-[linear-gradient(145deg,#7c3aed,#06b6d4)]" },
  Music: { initials: "S", gradient: "bg-[linear-gradient(145deg,#16a34a,#065f46)]" },
  Study: { initials: "D", gradient: "bg-[linear-gradient(145deg,#84cc16,#15803d)]" },
  Streaming: { initials: "Y", gradient: "bg-[linear-gradient(145deg,#ef4444,#991b1b)]" },
};

export type CardExpand = { direction: "left" | "right"; minHeight: number };

type ProductCardProps = {
  product: Product;
  active?: boolean;
  expand?: CardExpand;
  onActivate?: (id: string) => void;
  onDeactivate?: (id: string) => void;
  registerRef?: (id: string, node: HTMLElement | null) => void;
};

export default function ProductCard({
  product,
  active = false,
  expand,
  onActivate,
  onDeactivate,
  registerRef,
}: ProductCardProps) {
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
  const visual = categoryVisual[product.category];
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!registerRef) return;
    registerRef(product.slug, articleRef.current);
    return () => registerRef(product.slug, null);
  }, [product.slug, registerRef]);

  function handlePointerEnter(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "mouse") {
      onActivate?.(product.slug);
    }
  }

  function handlePointerLeave(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "mouse") {
      onDeactivate?.(product.slug);
    }
  }

  return (
    <article
      ref={articleRef}
      data-card-id={product.slug}
      style={
        active && expand
          ? {
              zIndex: 20,
              width: "calc(200% + 1.25rem)",
              minHeight: expand.minHeight,
              marginLeft: expand.direction === "left" ? "calc(-100% - 1.25rem)" : undefined,
            }
          : undefined
      }
      onClick={() => onActivate?.(product.slug)}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`relative flex flex-col gap-3.5 rounded-card border p-6 transition duration-300 ${
        active
          ? `${expand ? "" : "-translate-y-1"} border-neon/20 bg-[radial-gradient(420px_260px_at_92%_0%,rgba(163,230,53,0.16),transparent_65%),linear-gradient(150deg,#0a1712,#050a08)] text-[#eafff4] shadow-neon`
          : "border-line bg-paper shadow-soft"
      }`}
    >
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className={`grid h-13 w-13 shrink-0 place-items-center rounded-2xl text-xl font-extrabold text-white ${visual.gradient} ${
            available ? "" : "opacity-70 saturate-50"
          }`}
        >
          {visual.initials}
        </span>
        <div className="min-w-0">
          <p
            className={`text-[0.78rem] font-bold tracking-[0.06em] uppercase ${
              active ? "text-neon" : "text-emerald"
            }`}
          >
            {product.category}
          </p>
          <h3 className="text-[1.18rem] leading-tight font-extrabold">
            <Link href={`/products/${product.slug}`} className="hover:underline">
              {product.name}
            </Link>
          </h3>
        </div>
        <span
          className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-[0.7rem] font-extrabold tracking-wide ${
            available
              ? active
                ? "bg-neon/15 text-neon"
                : "bg-blue-badge text-blue-text"
              : active
                ? "border border-neon/25 bg-neon/10 text-neon"
                : "border border-line bg-ivory-soft text-[#6b5d2f]"
          }`}
        >
          {available ? t("k29") : t("k39")}
        </span>
      </div>

      <p className={`text-sm ${active ? "text-[#a9cbb8]" : "text-muted"}`}>{copy.description}</p>

      {available && pack ? (
        <>
          <PackageToggle
            packages={product.packages}
            value={selected}
            onChange={setSelected}
            tone={active ? "dark" : "light"}
            idPrefix={product.slug}
          />

          <div className="mt-auto flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-1">
            <span className={`text-[1.9rem] font-extrabold tracking-tight ${active ? "text-neon" : "text-ink"}`}>
              {formatPrice(pack.priceKs)}
            </span>
            <span className={`text-sm font-semibold ${active ? "text-[#93bda6]" : "text-muted"}`}>
              {packText.duration}
            </span>
            {packText.note ? (
              <span
                className={`rounded-full px-2.5 py-1 text-[0.72rem] font-extrabold ${
                  active ? "bg-orange/15 text-[#ffb27a]" : "bg-orange/10 text-[#92400e]"
                }`}
              >
                {packText.note}
              </span>
            ) : null}
          </div>
        </>
      ) : null}

      <dl className={`grid gap-1.5 text-sm ${active ? "text-[#a9cbb8]" : "text-muted"}`}>
        <div className="flex items-start gap-2">
          <dt className="sr-only">{t("k52")}</dt>
          <ShieldCheckIcon
            width={16}
            height={16}
            className={`mt-1 shrink-0 ${active ? "text-neon" : "text-emerald"}`}
          />
          <dd>{copy.warranty}</dd>
        </div>
        <div className="flex items-start gap-2">
          <dt className="sr-only">{t("k110")}</dt>
          <BoltIcon
            width={16}
            height={16}
            className={`mt-1 shrink-0 ${active ? "text-neon" : "text-emerald"}`}
          />
          <dd>{copy.delivery}</dd>
        </div>
      </dl>

      {available ? (
        <Link
          href={`/?product=${product.slug}&package=${selected}#order`}
          className={`btn mt-1 w-full ${active ? "bg-neon text-dark hover:bg-neon/90" : "btn-dark"}`}
        >
          {t("k34")}
          <ArrowRightIcon width={17} height={17} />
        </Link>
      ) : (
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
          <Link
            href={`/?product=${product.slug}#order`}
            className={`inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-bold hover:underline ${
              active ? "text-neon" : "text-emerald"
            }`}
          >
            {t("k111")}
            <ArrowRightIcon width={16} height={16} />
          </Link>
          <Link
            href={`/products/${product.slug}`}
            className={`inline-flex min-h-11 items-center py-2 text-sm font-semibold hover:underline ${
              active ? "text-[#a9cbb8] hover:text-neon" : "text-muted hover:text-emerald"
            }`}
          >
            {t("k112")}
          </Link>
        </div>
      )}
    </article>
  );
}
