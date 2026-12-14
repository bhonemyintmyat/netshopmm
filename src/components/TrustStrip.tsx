import { BoltIcon, ChatIcon, GamepadIcon, TagIcon } from "./icons";

const items = [
  {
    title: "Singapore low-ping VPN",
    copy: "Stable connection for games, streaming and daily work.",
    Icon: GamepadIcon,
  },
  {
    title: "Instant Muse AI Token top-up",
    copy: "Tokens added straight into your account after payment.",
    Icon: BoltIcon,
  },
  {
    title: "KPay / WavePay",
    copy: "Payment method confirmed in chat before you transfer.",
    Icon: TagIcon,
  },
  {
    title: "Messenger support",
    copy: "Ask anything before you buy — no pressure.",
    Icon: ChatIcon,
  },
];

export default function TrustStrip() {
  return (
    <section aria-label="Why you can trust NetShop MM" className="relative overflow-hidden bg-dark text-[#dff7ea]">
      <div className="wrap relative grid gap-5 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-2 lg:py-5">
        {items.map(({ title, copy, Icon }, index) => (
          <div
            key={title}
            className={`flex items-start gap-3 px-1 py-1 lg:px-5 ${
              index > 0 ? "lg:border-l lg:border-neon/15" : ""
            }`}
          >
            <Icon width={22} height={22} className="mt-0.5 shrink-0 text-neon" />
            <div>
              <p className="text-[0.97rem] leading-snug font-bold">{title}</p>
              <p className="text-sm leading-snug text-[#93bda6]">{copy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
