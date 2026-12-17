"use client";

import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { ArrowRightIcon } from "./icons";
import type { DictKey } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/LanguageProvider";

const steps: Array<{ titleKey: DictKey; copyKey: DictKey }> = [
  { titleKey: "k62", copyKey: "k63" },
  { titleKey: "k64", copyKey: "k65" },
  { titleKey: "k66", copyKey: "k67" },
  { titleKey: "k68", copyKey: "k69" },
];

export default function HowToOrder() {
  const { t } = useLanguage();

  return (
    <section id="how" className="py-16 md:py-20">
      <div className="wrap">
        <SectionHeading
          eyebrow={t("k59")}
          title={t("k60")}
          description={t("k61")}
        />

        <ol className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.titleKey} className="rounded-card border border-line bg-paper p-6 shadow-soft">
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-dark text-[1.05rem] font-extrabold text-neon shadow-[0_0_18px_rgba(163,230,53,0.35)]">
                {index + 1}
              </span>
              <h3 className="text-[1.05rem] font-extrabold">{t(step.titleKey)}</h3>
              <p className="mt-1.5 text-sm text-muted">{t(step.copyKey)}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col items-start gap-3 rounded-card border border-line bg-ivory-soft/70 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-ink-soft">{t("k142")}</p>
          <Link
            href="/#order"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-emerald hover:underline"
          >
            {t("k143")}
            <ArrowRightIcon width={16} height={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
