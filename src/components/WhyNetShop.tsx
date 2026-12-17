"use client";

import SectionHeading from "./SectionHeading";
import { BoltIcon, DevicesIcon, ShieldCheckIcon, TagIcon } from "./icons";
import type { DictKey } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/LanguageProvider";

const reasons: Array<{ titleKey: DictKey; copyKey: DictKey; tagKey: DictKey; Icon: typeof TagIcon }> = [
  { titleKey: "k3", copyKey: "k50", tagKey: "k51", Icon: TagIcon },
  { titleKey: "k52", copyKey: "k53", tagKey: "k54", Icon: ShieldCheckIcon },
  { titleKey: "k4", copyKey: "k55", tagKey: "k56", Icon: BoltIcon },
  { titleKey: "k6", copyKey: "k57", tagKey: "k58", Icon: DevicesIcon },
];

export default function WhyNetShop() {
  const { t } = useLanguage();

  return (
    <section id="why" className="dark-glow relative overflow-hidden bg-dark py-16 text-[#eafff4] md:py-20">
      <div className="wrap relative">
        <SectionHeading
          eyebrow={t("k47")}
          tone="dark"
          title={t("k48")}
          description={t("k49")}
        />

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ titleKey, copyKey, tagKey, Icon }) => (
            <div
              key={titleKey}
              className="rounded-card border border-neon/20 bg-neon/[0.045] p-6 transition-colors hover:border-neon/40"
            >
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-neon/25 bg-neon/10 text-neon shadow-[0_0_22px_rgba(163,230,53,0.18)]">
                <Icon width={24} height={24} />
              </span>
              <h3 className="text-[1.08rem] font-extrabold">{t(titleKey)}</h3>
              <p className="mt-2 text-sm text-[#a9cbb8]">{t(copyKey)}</p>
              <p className="mt-4 inline-block rounded-full border border-[#2fd8f2]/40 px-3 py-1 text-[0.78rem] font-bold text-[#2fd8f2]">
                {t(tagKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
