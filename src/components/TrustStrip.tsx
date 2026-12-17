"use client";

import { BoltIcon, ChatIcon, GamepadIcon, TagIcon } from "./icons";
import type { DictKey } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/LanguageProvider";

const items: Array<{ titleKey: DictKey; copyKey: DictKey; Icon: typeof GamepadIcon }> = [
  { titleKey: "k18", copyKey: "k19", Icon: GamepadIcon },
  { titleKey: "k20", copyKey: "k21", Icon: BoltIcon },
  { titleKey: "k101", copyKey: "k22", Icon: TagIcon },
  { titleKey: "k23", copyKey: "k24", Icon: ChatIcon },
];

export default function TrustStrip() {
  const { t } = useLanguage();

  return (
    <section aria-label={t("k102")} className="relative overflow-hidden bg-dark text-[#dff7ea]">
      <div className="wrap relative grid gap-5 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-2 lg:py-5">
        {items.map(({ titleKey, copyKey, Icon }, index) => (
          <div
            key={titleKey}
            className={`flex items-start gap-3 px-1 py-1 lg:px-5 ${
              index > 0 ? "lg:border-l lg:border-neon/15" : ""
            }`}
          >
            <Icon width={22} height={22} className="mt-0.5 shrink-0 text-neon" />
            <div>
              <p className="text-[0.97rem] leading-snug font-bold">{t(titleKey)}</p>
              <p className="text-sm leading-snug text-[#93bda6]">{t(copyKey)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
