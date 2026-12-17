"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CloseIcon, MenuIcon } from "./icons";
import type { DictKey } from "@/i18n/dictionary";
import LanguageToggle from "@/i18n/LanguageToggle";
import { useLanguage } from "@/i18n/LanguageProvider";

const links: Array<{ href: string; key: DictKey }> = [
  { href: "/products", key: "k85" },
  { href: "/#why", key: "k86" },
  { href: "/#how", key: "k87" },
  { href: "/faq", key: "k88" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/products" ? pathname.startsWith("/products") : href === "/faq" && pathname.startsWith("/faq");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ivory/85 backdrop-blur-md">
      <div className="wrap flex items-center gap-3 py-3 md:gap-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2.5 rounded-lg font-extrabold tracking-wide"
        >
          <Image
            src="/logo-mark.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-[10px] object-cover"
            priority
          />
          <span className="leading-tight">
            <span className="block text-[1.05rem]">NETSHOP MM</span>
            <span className="hidden text-[0.66rem] font-semibold tracking-[0.14em] text-muted xl:block">
              {t("k89")}
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-4 lg:flex xl:gap-6" aria-label={t("k94")}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`rounded py-2 text-[0.95rem] font-semibold whitespace-nowrap transition-colors hover:text-emerald ${
                isActive(link.href) ? "text-emerald" : "text-muted"
              }`}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <LanguageToggle className="ml-auto lg:ml-0" />

        <Link
          href="/#order"
          onClick={() => setOpen(false)}
          className="btn btn-order hidden min-h-11 shrink-0 px-5 py-2.5 text-sm whitespace-nowrap lg:inline-flex"
        >
          {t("k91")}
        </Link>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink ring-1 ring-line ring-inset transition-colors hover:bg-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("k93") : t("k92")}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon width={22} height={22} /> : <MenuIcon width={22} height={22} />}
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-ivory-soft lg:hidden">
          <nav className="wrap flex flex-col py-2" aria-label={t("k95")}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-lg px-2 text-base font-semibold ${
                  isActive(link.href) ? "text-emerald" : "text-ink-soft"
                }`}
              >
                {t(link.key)}
              </Link>
            ))}
            <Link
              href="/#order"
              onClick={() => setOpen(false)}
              className="btn btn-order mt-2 mb-2 w-full"
            >
              {t("k90")}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
