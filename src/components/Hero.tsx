"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { CheckIcon } from "./icons";
import type { DictKey } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/LanguageProvider";

const trustPointKeys: DictKey[] = ["k3", "k4", "k5", "k6"];

const heroCard: {
  titleKey: DictKey;
  introKey: DictKey;
  points: Array<{ titleKey: DictKey; detailKey: DictKey }>;
  popular: Array<{ label: string; href: string }>;
} = {
  titleKey: "k7",
  introKey: "k8",
  points: [
    { titleKey: "k9", detailKey: "k10" },
    { titleKey: "k11", detailKey: "k12" },
    { titleKey: "k13", detailKey: "k14" },
    { titleKey: "k15", detailKey: "k16" },
  ],
  popular: [
    { label: "VPN Singapore", href: "/products/vpn-singapore" },
    { label: "Muse AI Token", href: "/products/muse-ai-token" },
  ],
};

export default function Hero() {
  const { t, lang } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);

  const headlineLines = t("k1").split(/,\s*|၊\s*/);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
  }

  return (
    <section className="hero-glow relative overflow-hidden">
      <div className="wrap relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:py-20">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm font-semibold text-muted">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-bright shadow-[0_0_0_4px_rgba(0,168,107,0.16)]" />
            {t("k0")}
          </p>

          <h1
            className={`mt-5 font-extrabold tracking-tight ${
              lang === "my"
                ? "text-[clamp(1.85rem,4.4vw,3rem)] leading-[1.5]"
                : "text-[clamp(2.1rem,5.2vw,3.5rem)] leading-[1.15]"
            }`}
          >
            {headlineLines.map((line, index) => (
              <span key={line}>
                {index > 0 ? <br /> : null}
                {index === 1 ? (
                  <span className="relative inline-block text-emerald">
                    <span className="relative z-10">{line}</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1 z-0 h-2.5 rounded-sm bg-neon/50"
                    />
                  </span>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p className="mt-5 max-w-[34rem] text-[1.05rem] text-muted">{t("k2")}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/#order" className="btn btn-order">
              {t("k90")}
            </Link>
            <Link href="/#products" className="btn btn-ghost">
              {t("k100")}
            </Link>
          </div>

          <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 text-[0.93rem] font-semibold text-muted sm:grid-cols-2">
            {trustPointKeys.map((key) => (
              <li key={key} className="flex items-start gap-2.5">
                <CheckIcon width={17} height={17} className="mt-1 shrink-0 text-emerald" />
                {t(key)}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-[460px]">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[36px] bg-emerald/10 blur-2xl"
          />

          <div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            className="group/card relative overflow-hidden rounded-[28px] p-6 shadow-[0_24px_60px_-24px_rgba(5,10,8,0.45)] ring-1 ring-line sm:p-7"
            style={{
              background:
                "radial-gradient(120% 90% at 8% 0%, #ffffff 0%, rgba(255,255,255,0) 55%), linear-gradient(160deg, #faf9f4 0%, #f6f4ea 55%, #f0eee1 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
              style={{
                background:
                  "radial-gradient(240px 240px at var(--pointer-x, 50%) var(--pointer-y, 50%), rgba(0,168,107,0.13), transparent 70%)",
              }}
            />

            <div className="relative">
              <div className="group/logo mb-5 inline-flex items-center gap-2.5">
                <Image
                  src="/logo-mark.png"
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-lg object-cover"
                />
                <span className="text-[0.95rem] font-extrabold tracking-wide text-emerald opacity-0 transition-opacity duration-200 group-hover/logo:opacity-100">
                  NetShop MM
                </span>
              </div>

              <h2 className="text-[1.6rem] font-extrabold leading-tight tracking-tight text-emerald sm:text-[1.85rem]">
                {t(heroCard.titleKey)}
              </h2>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{t(heroCard.introKey)}</p>

              <ul className="mt-5 space-y-1 border-t border-emerald/15 pt-4">
                {heroCard.points.map((point) => (
                  <li
                    key={point.titleKey}
                    className="group flex items-start gap-3 rounded-xl px-1.5 py-1.5 transition-colors duration-200 hover:bg-emerald/[0.05]"
                  >
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald text-paper transition-transform duration-200 group-hover:scale-105">
                      <CheckIcon width={15} height={15} />
                    </span>
                    <div>
                      <p className="text-[0.95rem] font-extrabold leading-snug text-emerald">
                        {t(point.titleKey)}
                      </p>
                      <p className="text-[0.8rem] leading-snug text-muted">{t(point.detailKey)}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-emerald/20 bg-[linear-gradient(120deg,#f4f8f0,#edf3e5)] px-4 py-3">
                <p className="text-[0.62rem] font-extrabold tracking-[0.16em] text-emerald/70">
                  {t("k17")}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.95rem] font-extrabold text-emerald">
                  {heroCard.popular.map((item, index) => (
                    <span key={item.href} className="inline-flex items-center gap-2">
                      {index > 0 ? (
                        <span aria-hidden="true" className="text-emerald/40">
                          •
                        </span>
                      ) : null}
                      <Link
                        href={item.href}
                        className="rounded transition-colors hover:text-emerald-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
                      >
                        {item.label}
                      </Link>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
