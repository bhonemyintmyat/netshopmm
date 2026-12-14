import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import { ArrowRightIcon, ChatIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about ordering, payment, delivery, warranty and coming-soon products at NetShop MM.",
};

export default function FAQPage() {
  return (
    <>
      <FAQ headingAs="h1" />

      <section className="pb-16 md:pb-20">
        <div className="wrap">
          <div className="flex flex-col items-start gap-5 rounded-card border border-neon/20 bg-[radial-gradient(480px_280px_at_100%_0%,rgba(163,230,53,0.15),transparent_65%),linear-gradient(150deg,#0a1712,#050a08)] p-6 text-[#eafff4] shadow-neon sm:p-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-neon/25 bg-neon/10 text-neon">
                <ChatIcon width={22} height={22} />
              </span>
              <div>
                <h2 className="text-[1.25rem] font-extrabold">Still have a question?</h2>
                <p className="mt-1 max-w-lg text-sm text-[#a9cbb8]">
                  Ask before you buy. Tell us your device and what you need — we will explain the right
                  package, price and warranty first.
                </p>
              </div>
            </div>
            <Link href="/#order" className="btn btn-order shrink-0">
              Build your message
              <ArrowRightIcon width={17} height={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
