"use client";

import SectionHeading from "./SectionHeading";
import type { DictKey } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/LanguageProvider";

const faqs: Array<{ questionKey: DictKey; answerKey: DictKey }> = [
  { questionKey: "k73", answerKey: "k74" },
  { questionKey: "k75", answerKey: "k76" },
  { questionKey: "k77", answerKey: "k78" },
  { questionKey: "k79", answerKey: "k80" },
  { questionKey: "k81", answerKey: "k82" },
  { questionKey: "k83", answerKey: "k84" },
];

export default function FAQ({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const { t } = useLanguage();

  return (
    <section id="faq" className="py-16 md:py-20">
      <div className="wrap">
        <SectionHeading
          as={headingAs}
          eyebrow={t("k70")}
          title={t("k71")}
          description={t("k72")}
        />

        <div className="mt-8 max-w-3xl">
          {faqs.map((item, index) => (
            <details
              key={item.questionKey}
              className="group mb-3 rounded-2xl border border-line bg-paper px-5 open:shadow-soft"
              open={index === 0}
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-bold text-ink">
                {t(item.questionKey)}
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald/10 text-lg font-bold text-emerald transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-5 text-[0.96rem] text-muted">{t(item.answerKey)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
