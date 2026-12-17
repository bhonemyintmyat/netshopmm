import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import T from "@/i18n/T";

export default function NotFound() {
  return (
    <section className="hero-glow relative overflow-hidden">
      <div className="wrap relative py-20 text-center md:py-28">
        <p className="text-[0.8rem] font-extrabold tracking-[0.14em] text-emerald">404</p>
        <h1 className="mt-2 text-[clamp(2rem,5vw,3rem)] font-extrabold">
          <T k="k184" />
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          <T k="k185" />
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/products" className="btn btn-dark">
            <T k="k186" />
            <ArrowRightIcon width={17} height={17} />
          </Link>
          <Link href="/#order" className="btn btn-ghost">
            <T k="k109" />
          </Link>
        </div>
      </div>
    </section>
  );
}
