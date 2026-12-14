import SectionHeading from "./SectionHeading";

const faqs = [
  {
    question: "How do I order?",
    answer:
      "Pick a product and package, copy the generated order message, and send it to us on Messenger or Telegram. We confirm price, warranty and payment before anything is delivered.",
  },
  {
    question: "Which payment methods are accepted?",
    answer:
      "KPay and WavePay. We confirm the exact amount in chat first — only transfer after everything is clear.",
  },
  {
    question: "How fast is delivery?",
    answer:
      "VPN and Muse AI Token orders are prepared quickly after payment confirmation. Each product card lists its delivery note so you know what to expect.",
  },
  {
    question: "What warranty do I get?",
    answer:
      "Warranty is stated on every product card and confirmed again in chat before you pay. VPN includes setup help and support if connection issues happen; Muse AI Token includes the warranty stated on the product page.",
  },
  {
    question: "Can I ask before buying?",
    answer:
      "Yes. Message us with any question — which package fits, how setup works, or whether a product is right for your device. There is no obligation to buy.",
  },
  {
    question: "Are coming-soon products available now?",
    answer:
      "No. Products marked “Coming soon” are not on sale yet. They will be announced only after supply, price, delivery type and warranty are confirmed.",
  },
];

export default function FAQ({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <section id="faq" className="py-16 md:py-20">
      <div className="wrap">
        <SectionHeading
          as={headingAs}
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Still unsure? Ask before you buy — we would rather explain twice than have you guess."
        />

        <div className="mt-8 max-w-3xl">
          {faqs.map((item, index) => (
            <details
              key={item.question}
              className="group mb-3 rounded-2xl border border-line bg-paper px-5 open:shadow-soft"
              open={index === 0}
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-bold text-ink">
                {item.question}
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald/10 text-lg font-bold text-emerald transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-5 text-[0.96rem] text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
