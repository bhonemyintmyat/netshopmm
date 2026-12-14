import SectionHeading from "./SectionHeading";
import { BoltIcon, DevicesIcon, ShieldCheckIcon, TagIcon } from "./icons";

const reasons = [
  {
    title: "Clear price",
    copy: "Every package shows its Kyat price and duration before you message us — no hidden fees.",
    tag: "No surprises",
    Icon: TagIcon,
  },
  {
    title: "Warranty",
    copy: "Warranty is stated next to each product, then confirmed again in chat before you pay.",
    tag: "Stated per product",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Fast delivery",
    copy: "VPN and Muse AI token orders are prepared right after payment confirmation.",
    tag: "After payment",
    Icon: BoltIcon,
  },
  {
    title: "Setup help",
    copy: "We walk you through Outline / V2Ray setup on Android, iPhone, Windows and Mac.",
    tag: "Step by step",
    Icon: DevicesIcon,
  },
];

export default function WhyNetShop() {
  return (
    <section id="why" className="dark-glow relative overflow-hidden bg-dark py-16 text-[#eafff4] md:py-20">
      <div className="wrap relative">
        <SectionHeading
          eyebrow="WHY NETSHOP MM"
          tone="dark"
          title={
            <>
              Built for Myanmar users,
              <br />
              not for fine print.
            </>
          }
          description="Prices, warranty and delivery are written where you can see them — before you send a single Kyat."
        />

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ title, copy, tag, Icon }) => (
            <div
              key={title}
              className="rounded-card border border-neon/20 bg-neon/[0.045] p-6 transition-colors hover:border-neon/40"
            >
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-neon/25 bg-neon/10 text-neon shadow-[0_0_22px_rgba(163,230,53,0.18)]">
                <Icon width={24} height={24} />
              </span>
              <h3 className="text-[1.08rem] font-extrabold">{title}</h3>
              <p className="mt-2 text-sm text-[#a9cbb8]">{copy}</p>
              <p className="mt-4 inline-block rounded-full border border-[#2fd8f2]/40 px-3 py-1 text-[0.78rem] font-bold text-[#2fd8f2]">
                {tag}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
