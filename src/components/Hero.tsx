import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "./icons";
import { formatPrice } from "@/lib/formatPrice";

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

        <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[560px] overflow-hidden rounded-[28px] bg-dark shadow-neon lg:max-w-none">
          <Image
            src="/hero-shield.webp"
            alt="Neon-lit shield artwork representing NetShop MM digital subscriptions"
            fill
            priority
            sizes="(min-width: 1024px) 45vw, (min-width: 640px) 560px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent"
          />

          <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-neon/25 bg-dark/75 px-3.5 py-2 text-xs font-bold text-[#eafff4] backdrop-blur">
            <span className="animate-glow h-2 w-2 rounded-full bg-neon shadow-[0_0_10px_#a3e635]" />
            Singapore Server
          </span>
          <span className="absolute top-4 right-4 inline-flex items-center rounded-full border border-neon/25 bg-dark/75 px-3.5 py-2 text-xs font-bold text-neon backdrop-blur">
            Low Ping
          </span>

          <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center gap-3 rounded-2xl border border-neon/25 bg-dark-card/85 p-4 text-[#eafff4] backdrop-blur-md">
            <div>
              <p className="text-xs font-semibold text-[#9fd8bd]">Best seller</p>
              <p className="text-[1.02rem] leading-tight font-extrabold">VPN Singapore</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-[1.25rem] font-extrabold tracking-tight text-neon">
                {formatPrice(5000)}
              </p>
              <p className="text-xs text-[#9fd8bd]">from 1 month</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
