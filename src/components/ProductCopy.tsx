"use client";

import { isAvailable, type Product, type ProductPackage } from "@/data/products";
import type { DictKey } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/LanguageProvider";
import { packageCopyKeys, packageNoteKeys, productCopyKeys } from "@/i18n/productCopy";

export type Translate = (key: DictKey) => string;

export function localizeProduct(product: Product, t: Translate) {
  const keys = productCopyKeys[product.slug];

  return {
    description: keys ? t(keys.shortDescription) : product.shortDescription,
    warranty: keys ? t(keys.warranty) : product.warranty,
    delivery: keys ? t(keys.delivery) : product.delivery,
  };
}

export function localizePackage(pack: ProductPackage, t: Translate) {
  const keys = packageCopyKeys[pack.label];

  return {
    label: keys ? t(keys.label) : pack.label,
    duration: keys ? t(keys.duration) : pack.duration,
    note: pack.note ? (packageNoteKeys[pack.note] ? t(packageNoteKeys[pack.note]) : pack.note) : undefined,
  };
}

export function useProductText(product: Product) {
  const { t } = useLanguage();
  return localizeProduct(product, t);
}

export function usePackageText(pack: ProductPackage) {
  const { t } = useLanguage();
  return localizePackage(pack, t);
}

export function ProductField({
  product,
  field,
}: {
  product: Product;
  field: "shortDescription" | "warranty" | "delivery";
}) {
  const copy = useProductText(product);
  const value = field === "shortDescription" ? copy.description : copy[field];
  return <>{value}</>;
}

export function ProductStatusBadge({ product }: { product: Product }) {
  const { t } = useLanguage();
  return <>{isAvailable(product) ? t("k29") : t("k39")}</>;
}
