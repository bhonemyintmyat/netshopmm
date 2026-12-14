import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { ArrowRightIcon } from "./icons";

const steps = [
  {
    title: "Choose a product",
    copy: "Pick a product and package. The price, duration and warranty update instantly.",
  },
  {
    title: "Message NetShop MM",
    copy: "Send the ready-made order message through Messenger or Telegram.",
  },
  {
    title: "Pay with KPay or WavePay",
    copy: "We confirm the total and warranty in chat before you transfer any money.",
  },
  {
    title: "Receive delivery and setup help",
    copy: "Get your VPN key or token top-up, plus step-by-step setup support.",
  },
];

export default function HowToOrder() {
  return (
    <section id="how" className="py-16 md:py-20">
      <div className="wrap">
        <SectionHeading
          eyebrow="HOW TO ORDER"
          title="Four steps, no guesswork"
          description="Ordering takes a few minutes. If anything is unclear, ask first — you can always decide after we explain."
        />

        <ol className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-card border border-line bg-paper p-6 shadow-soft">
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-dark text-[1.05rem] font-extrabold text-neon shadow-[0_0_18px_rgba(163,230,53,0.35)]">
                {index + 1}
              </span>
              <h3 className="text-[1.05rem] font-extrabold">{step.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{step.copy}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col items-start gap-3 rounded-card border border-line bg-ivory-soft/70 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-ink-soft">
            Not sure which package fits? Ask us — we will explain before you pay.
          </p>
          <Link
            href="/#order"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-emerald hover:underline"
          >
            Build your order message
            <ArrowRightIcon width={16} height={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
