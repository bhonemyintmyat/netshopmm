"use client";

import { useLanguage } from "./LanguageProvider";
import type { Lang } from "./dictionary";

const options: Array<{ value: Lang; label: string; nameKey: "k97" | "k98" }> = [
  { value: "en", label: "EN", nameKey: "k97" },
  { value: "my", label: "မြန်မာ", nameKey: "k98" },
];

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("k96")}
      className={`inline-flex shrink-0 items-center rounded-full border border-line bg-paper p-1 ${className}`}
    >
      {options.map((option) => {
        const active = lang === option.value;
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value}
            aria-pressed={active}
            aria-label={t(option.nameKey)}
            onClick={() => setLang(option.value)}
            className={`inline-flex min-h-9 min-w-9 items-center justify-center rounded-full px-2.5 text-xs font-extrabold transition-colors ${
              active ? "bg-dark text-neon" : "text-muted hover:text-emerald"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
