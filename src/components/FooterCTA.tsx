"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { DictKey } from "@/i18n/dictionary";
import { FacebookIcon, MessengerIcon, TelegramIcon } from "./icons";

type Contact = {
  label: string;
  labelKey?: DictKey;
  href?: string;
  Icon: typeof MessengerIcon;
  primary?: boolean;
};

export default function FooterCTA() {
  const { t } = useLanguage();
  const messenger = siteConfig.links.messenger;
  const telegram = siteConfig.links.telegram;
  const tiktok = siteConfig.links.tiktok;

  const contacts: Contact[] = [
    { label: "Messenger", href: messenger, Icon: MessengerIcon, primary: true },
    { label: "Telegram", href: telegram, Icon: TelegramIcon },
    { label: "Facebook Page", labelKey: "k168", href: tiktok, Icon: FacebookIcon },
  ];

  const hasAnyLink = Boolean(messenger || telegram || tiktok);

  return (
    <section id="contact" className="relative overflow-hidden bg-dark pt-16 pb-10 text-[#eafff4] md:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(620px_340px_at_50%_115%,rgba(163,230,53,0.22),transparent_65%)]"
      />

      <div className="wrap relative text-center">
        <h2 className="mx-auto max-w-3xl whitespace-pre-line text-[clamp(1.6rem,4vw,2.5rem)] font-extrabold">
          {t("k170")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[#a9cbb8]">{t("k171")}</p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {contacts.map(({ label, labelKey, href, Icon, primary }) => {
            const text = labelKey ? t(labelKey) : label;
            return href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${primary ? "btn-order" : "btn-soft"}`}
              >
                <Icon width={19} height={19} />
                {text}
              </a>
            ) : (
              <button
                key={label}
                type="button"
                disabled
                title={t("k167").replace("{label}", text)}
                className="btn btn-disabled"
              >
                <Icon width={19} height={19} />
                {text}
              </button>
            );
          })}
        </div>

        {!hasAnyLink ? (
          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#93bda6]">{t("k172")}</p>
        ) : null}

        <p className="mt-5 text-sm text-[#93bda6]">
          {t("k173")}{" "}
          <Link href="/#order" className="font-bold text-neon hover:underline">
            {t("k143")}
          </Link>
        </p>
      </div>

      <footer className="wrap relative mt-12 border-t border-neon/15 pt-7">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#7fa892]">
          <Link href="/" className="flex items-center gap-2.5 text-base font-extrabold text-[#eafff4]">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(145deg,#0d2b1f,#050b08)] text-neon ring-1 ring-neon/25">
              N
            </span>
            NETSHOP MM
          </Link>

          <nav className="flex flex-wrap gap-x-6 gap-y-1" aria-label={t("k174")}>
            <Link href="/products" className="inline-flex min-h-11 items-center hover:text-neon">
              {t("k85")}
            </Link>
            <Link href="/#why" className="inline-flex min-h-11 items-center hover:text-neon">
              {t("k86")}
            </Link>
            <Link href="/#how" className="inline-flex min-h-11 items-center hover:text-neon">
              {t("k87")}
            </Link>
            <Link href="/faq" className="inline-flex min-h-11 items-center hover:text-neon">
              {t("k88")}
            </Link>
          </nav>

          <p>
            © {new Date().getFullYear()} NetShop MM · {t("k175")}
          </p>
        </div>
      </footer>
    </section>
  );
}
