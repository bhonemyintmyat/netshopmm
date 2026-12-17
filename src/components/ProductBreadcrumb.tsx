"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function ProductBreadcrumb({ productName }: { productName: string }) {
  const { t } = useLanguage();

  return (
    <nav aria-label={t("k128")} className="text-sm font-semibold text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="hover:text-emerald hover:underline">
            {t("k127")}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href="/products" className="hover:text-emerald hover:underline">
            {t("k85")}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-ink">
          {productName}
        </li>
      </ol>
    </nav>
  );
}
