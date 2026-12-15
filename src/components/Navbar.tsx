"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CloseIcon, MenuIcon } from "./icons";

const links = [
  { href: "/products", label: "Products" },
  { href: "/#why", label: "Why Us" },
  { href: "/#how", label: "How to Order" },
  { href: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/products" ? pathname.startsWith("/products") : href === "/faq" && pathname.startsWith("/faq");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ivory/85 backdrop-blur-md">
      <div className="wrap flex items-center gap-3 py-3 md:gap-7">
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
            <span className="hidden text-[0.66rem] font-semibold tracking-[0.14em] text-muted sm:block">
              DIGITAL SUBSCRIPTIONS
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-6 md:flex" aria-label="Main menu">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`rounded py-2 text-[0.95rem] font-semibold transition-colors hover:text-emerald ${
                isActive(link.href) ? "text-emerald" : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#order"
          onClick={() => setOpen(false)}
          className="btn btn-order ml-auto min-h-11 px-4 py-2.5 text-sm md:ml-0 md:px-5"
        >
          <span className="sm:hidden">Order</span>
          <span className="hidden sm:inline">Message to Order</span>
        </Link>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink ring-1 ring-line ring-inset transition-colors hover:bg-paper md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon width={22} height={22} /> : <MenuIcon width={22} height={22} />}
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-ivory-soft md:hidden">
          <nav className="wrap flex flex-col py-2" aria-label="Mobile menu">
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
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
