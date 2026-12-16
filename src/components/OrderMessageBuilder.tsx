"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getProduct, isAvailable, products } from "@/data/products";
import { siteConfig } from "@/config/site";
import { buildOrderMessage, type PaymentMethod } from "@/lib/orderMessage";
import { CopyIcon, MessengerIcon, TelegramIcon } from "./icons";

const availableProducts = products.filter(isAvailable);
const comingSoonProducts = products.filter((product) => product.status === "coming-soon");
const otherValue = "other";

const paymentMethods: PaymentMethod[] = ["KPay", "WavePay", "Ask in chat"];

function resolveInitial(productSlug?: string, packageParam?: string) {
  const product = productSlug ? getProduct(productSlug) : availableProducts[0];
  let packageIndex = 0;

  if (product && product.packages.length > 0) {
    const bestValue = product.packages.findIndex((item) => item.bestValue);
    packageIndex = bestValue >= 0 ? bestValue : 0;

    const wanted = Number(packageParam);
    if (
      packageParam !== undefined &&
      Number.isInteger(wanted) &&
      wanted >= 0 &&
      wanted < product.packages.length
    ) {
      packageIndex = wanted;
    }
  }

  return {
    slug: product ? product.slug : otherValue,
    packageIndex,
  };
}

type OrderMessageBuilderProps = {
  initialProduct?: string;
  initialPackage?: string;
};

function OrderMessageBuilder({ initialProduct, initialPackage }: OrderMessageBuilderProps) {
  const initial = resolveInitial(initialProduct, initialPackage);
  const [slug, setSlug] = useState(initial.slug);
  const [packageIndex, setPackageIndex] = useState(initial.packageIndex);
  const [deviceNote, setDeviceNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("KPay");
  const [otherName, setOtherName] = useState("");
  const [status, setStatus] = useState("");

  const product = slug === otherValue ? undefined : getProduct(slug);
  const available = product ? isAvailable(product) : false;
  const pack = available && product ? product.packages[packageIndex] : undefined;

  const message = useMemo(() => {
    if (available && product && pack) {
      return buildOrderMessage({
        productName: product.name,
        packageLabel: pack.label,
        priceKs: pack.priceKs,
        deviceNote,
        paymentMethod,
      });
    }

    const inquiryName = product?.name ?? (otherName.trim() || "တခြား digital product");
    return buildOrderMessage({ productName: inquiryName });
  }, [available, deviceNote, otherName, pack, paymentMethod, product]);

  const messengerUrl = siteConfig.links.messenger;
  const telegramUrl = siteConfig.links.telegram;
  const hasContactLinks = Boolean(messengerUrl || telegramUrl);

  function handleProductChange(value: string) {
    const next = getProduct(value);
    const best = next ? next.packages.findIndex((item) => item.bestValue) : -1;
    setSlug(next ? next.slug : otherValue);
    setPackageIndex(best >= 0 ? best : 0);
    setStatus("");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Copied — paste it in Messenger or Telegram.");
      return;
    } catch {
      // Older browsers / non-secure contexts fall back to execCommand.
    }

    const area = document.createElement("textarea");
    area.value = message;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();

    try {
      const copied = document.execCommand("copy");
      setStatus(copied ? "Copied — paste it in Messenger or Telegram." : "Select the message and copy it manually.");
    } catch {
      setStatus("Select the message and copy it manually.");
    } finally {
      document.body.removeChild(area);
    }
  }

  return (
    <div className="grid gap-8 rounded-[28px] border border-neon/20 bg-[radial-gradient(520px_320px_at_100%_0%,rgba(163,230,53,0.15),transparent_65%),linear-gradient(150deg,#0a1712,#050a08)] p-6 text-[#eafff4] shadow-neon sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-11">
      <div>
        <p className="mb-2 inline-block rounded-full bg-neon/12 px-3 py-1 text-[0.78rem] font-extrabold tracking-[0.12em] text-neon">
          ORDER MESSAGE
        </p>
        <h2 className="text-[clamp(1.55rem,3.2vw,2.1rem)] font-extrabold">
          Pick it, copy it,
          <br />
          send it.
        </h2>
        <p className="mt-2.5 max-w-md text-[0.99rem] text-[#a9cbb8]">
          Choose a product and package — we write the message for you. Paste it into Messenger or
          Telegram to start the order.
        </p>

        <div className="mt-5">
          <label htmlFor="order-product" className="mb-2 block text-sm font-bold text-[#c9ecda]">
            Product
          </label>
          <select
            id="order-product"
            value={slug}
            onChange={(event) => handleProductChange(event.target.value)}
            className="min-h-11 w-full cursor-pointer rounded-xl border border-neon/30 bg-dark/70 px-3.5 py-3 font-semibold text-[#eafff4] [color-scheme:dark]"
          >
            <optgroup label="Available now">
              {availableProducts.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Coming soon — ask first">
              {comingSoonProducts.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </optgroup>
            <option value={otherValue}>Other product / question</option>
          </select>
        </div>

        {slug === otherValue ? (
          <div className="mt-4">
            <label htmlFor="order-other" className="mb-2 block text-sm font-bold text-[#c9ecda]">
              What do you want to ask about?
            </label>
            <input
              id="order-other"
              type="text"
              value={otherName}
              maxLength={60}
              onChange={(event) => {
                setOtherName(event.target.value);
                setStatus("");
              }}
              placeholder="e.g. Netflix, ChatGPT Plus…"
              className="min-h-11 w-full rounded-xl border border-neon/30 bg-dark/70 px-3.5 py-3 font-semibold text-[#eafff4] placeholder:text-[#93bda6]/70"
            />
          </div>
        ) : null}

        {available && product ? (
          <>
            <div className="mt-4">
              <label htmlFor="order-package" className="mb-2 block text-sm font-bold text-[#c9ecda]">
                Package
              </label>
              <select
                id="order-package"
                value={packageIndex}
                onChange={(event) => {
                  setPackageIndex(Number(event.target.value));
                  setStatus("");
                }}
                className="min-h-11 w-full cursor-pointer rounded-xl border border-neon/30 bg-dark/70 px-3.5 py-3 font-semibold text-[#eafff4] [color-scheme:dark]"
              >
                {product.packages.map((item, index) => (
                  <option key={item.label} value={index}>
                    {item.label} — {item.duration} — {item.priceKs.toLocaleString("en-US")} Ks
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <label htmlFor="order-device" className="mb-2 block text-sm font-bold text-[#c9ecda]">
                Device <span className="font-medium text-[#93bda6]">(optional)</span>
              </label>
              <select
                id="order-device"
                value={deviceNote}
                onChange={(event) => {
                  setDeviceNote(event.target.value);
                  setStatus("");
                }}
                className="min-h-11 w-full cursor-pointer rounded-xl border border-neon/30 bg-dark/70 px-3.5 py-3 font-semibold text-[#eafff4] [color-scheme:dark]"
              >
                <option value="">Not specified</option>
                <option value="Android">Android</option>
                <option value="Mac">Mac</option>
                <option value="iPhone">iPhone</option>
                <option value="Windows">Windows</option>
              </select>
            </div>

            <div className="mt-4">
              <label htmlFor="order-payment" className="mb-2 block text-sm font-bold text-[#c9ecda]">
                Payment method
              </label>
              <select
                id="order-payment"
                value={paymentMethod}
                onChange={(event) => {
                  setPaymentMethod(event.target.value as PaymentMethod);
                  setStatus("");
                }}
                className="min-h-11 w-full cursor-pointer rounded-xl border border-neon/30 bg-dark/70 px-3.5 py-3 font-semibold text-[#eafff4] [color-scheme:dark]"
              >
                {paymentMethods.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : (
          <p className="mt-4 rounded-xl border border-neon/20 bg-neon/5 p-3.5 text-sm text-[#a9cbb8]">
            This item is not on sale yet. Send the question and we will reply when supply, price and
            warranty are confirmed.
          </p>
        )}
      </div>

      <div className="flex flex-col">
        <h3 className="sr-only">Order message preview</h3>
        <div
          lang="my"
          aria-label="Generated order message"
          className="min-h-44 flex-1 rounded-2xl border border-neon/30 bg-dark/65 p-5 text-[0.97rem] leading-relaxed break-words whitespace-pre-wrap"
        >
          {message}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button type="button" onClick={handleCopy} className="btn btn-order">
            <CopyIcon width={18} height={18} />
            Copy message
          </button>

          {messengerUrl ? (
            <a
              href={messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-soft"
            >
              <MessengerIcon width={18} height={18} />
              Messenger
            </a>
          ) : (
            <button type="button" className="btn btn-disabled" disabled title="Messenger link will be added soon">
              <MessengerIcon width={18} height={18} />
              Messenger
            </button>
          )}

          {telegramUrl ? (
            <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-soft">
              <TelegramIcon width={18} height={18} />
              Telegram
            </a>
          ) : (
            <button type="button" className="btn btn-disabled" disabled title="Telegram link will be added soon">
              <TelegramIcon width={18} height={18} />
              Telegram
            </button>
          )}
        </div>

        <p className="mt-3 min-h-5 text-sm font-semibold text-neon" aria-live="polite">
          {status}
        </p>

        <p className="mt-2 text-xs leading-relaxed text-[#93bda6]">
          {hasContactLinks
            ? "Payment and warranty are confirmed in chat before any transfer."
            : "Chat links are being set up — copy the message for now. Payment and warranty are always confirmed in chat first."}
        </p>
      </div>
    </div>
  );
}

function BuilderFallback() {
  return (
    <div
      aria-hidden="true"
      className="min-h-[32rem] animate-pulse rounded-[28px] border border-neon/20 bg-dark shadow-neon"
    />
  );
}

function BuilderWithParams() {
  const params = useSearchParams();
  const productParam = params.get("product") ?? undefined;
  const packageParam = params.get("package") ?? undefined;

  return (
    <OrderMessageBuilder
      key={`${productParam ?? ""}|${packageParam ?? ""}`}
      initialProduct={productParam}
      initialPackage={packageParam}
    />
  );
}

export default function OrderMessageBuilderSection() {
  return (
    <Suspense fallback={<BuilderFallback />}>
      <BuilderWithParams />
    </Suspense>
  );
}
