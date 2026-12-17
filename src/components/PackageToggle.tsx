"use client";

import type { ProductPackage } from "@/data/products";
import { useLanguage } from "@/i18n/LanguageProvider";
import { packageCopyKeys } from "@/i18n/productCopy";

type PackageToggleProps = {
  packages: ProductPackage[];
  value: number;
  onChange: (index: number) => void;
  tone?: "light" | "dark";
  idPrefix: string;
};

export default function PackageToggle({
  packages,
  value,
  onChange,
  tone = "light",
  idPrefix,
}: PackageToggleProps) {
  const { t } = useLanguage();
  const dark = tone === "dark";

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={t("k125")}>
      {packages.map((item, index) => {
        const selected = index === value;
        const keys = packageCopyKeys[item.label];
        return (
          <button
            key={`${idPrefix}-${item.label}`}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(index)}
            className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-bold transition-colors ${
              dark
                ? selected
                  ? "border-neon bg-neon/15 text-neon shadow-[0_0_16px_rgba(163,230,53,0.22)]"
                  : "border-neon/25 bg-neon/5 text-[#c9ecda] hover:border-neon/60 hover:text-neon"
                : selected
                  ? "border-emerald bg-emerald/10 text-emerald"
                  : "border-line bg-ivory text-muted hover:border-emerald/50 hover:text-emerald"
            }`}
          >
            {keys ? t(keys.label) : item.label}
          </button>
        );
      })}
    </div>
  );
}
