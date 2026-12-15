import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "./icons";

const trustPoints = ["Clear price", "Fast delivery", "Warranty stated per product", "Setup help"];

export default function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden">
      <div className="wrap relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm font-semibold text-muted">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-bright shadow-[0_0_0_4px_rgba(0,168,107,0.16)]" />
            Trusted Digital Shop
          </p>

          <h1 className="mt-5 text-[clamp(2.1rem,5.2vw,3.5rem)] font-extrabold leading-[1.15] tracking-tight">
            Digital products,
            <br />
            <span className="relative inline-block text-emerald">
              <span className="relative z-10">clear price,</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 z-0 h-2.5 rounded-sm bg-neon/50"
              />
            </span>
            <br />
            trusted delivery.
          </h1>

          <p className="mt-5 max-w-[34rem] text-[1.05rem] text-muted">
            VPN, Muse AI Token, creator tools, music, and study subscriptions for Myanmar users — with
            <strong className="font-semibold text-ink"> clear warranty</strong> and fast Messenger support.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/#order" className="btn btn-order">
              Message to Order
            </Link>
            <Link href="/#products" className="btn btn-ghost">
              View Products
            </Link>
          </div>

          <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 text-[0.93rem] font-semibold text-muted sm:grid-cols-2">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckIcon width={17} height={17} className="mt-1 shrink-0 text-emerald" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[420px]">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[36px] bg-emerald/10 blur-2xl"
          />
          <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] bg-paper ring-1 ring-line shadow-[0_24px_60px_-24px_rgba(5,10,8,0.45)]">
            <Image
              src="/hero-shield.jpg"
              alt="NetShop MM VPN package prices: 1 month 5,000 Ks, 3 months 13,000 Ks, 6 months 24,000 Ks, with Android, iPhone, Windows, and Mac support"
              fill
              priority
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
