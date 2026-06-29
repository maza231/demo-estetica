import { type ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Larghezza massima del contenuto. */
  width?: "default" | "narrow";
};

export default function Section({
  id,
  children,
  className = "",
  width = "default",
}: SectionProps) {
  const maxWidth = width === "narrow" ? "max-w-3xl" : "max-w-6xl";
  return (
    <section
      id={id}
      className={`scroll-mt-24 px-5 py-16 sm:px-6 sm:py-20 lg:py-24 ${className}`}
    >
      <div className={`mx-auto w-full ${maxWidth}`}>{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-rosewood">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl font-semibold leading-tight text-espresso sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-mocha">{subtitle}</p>
      )}
    </div>
  );
}
