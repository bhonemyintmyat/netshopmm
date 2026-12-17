import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  id?: string;
  /** Use `h1` for page-level headings; sections default to `h2`. */
  as?: "h1" | "h2";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  id,
  as: Heading = "h2",
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <div className={`max-w-[42rem] ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p
        className={`mb-3 inline-block rounded-full px-3 py-1 text-[0.78rem] font-extrabold tracking-[0.12em] ${
          dark ? "bg-neon/12 text-neon" : "bg-emerald/10 text-emerald"
        }`}
      >
        {eyebrow}
      </p>
      <Heading
        id={id}
        className={`text-[clamp(1.75rem,3.6vw,2.4rem)] font-extrabold ${
          dark ? "text-[#eafff4]" : "text-ink"
        }`}
      >
        {title}
      </Heading>
      {description ? (
        <p className={`mt-3 text-[1.02rem] ${dark ? "text-[#a9cbb8]" : "text-muted"}`}>{description}</p>
      ) : null}
    </div>
  );
}
