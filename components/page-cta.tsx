import Link from "next/link";

type PageCtaProps = {
  title: string;
  description?: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: "dark" | "light";
};

export function PageCta({
  title,
  description,
  primaryCta,
  secondaryCta,
  variant = "dark",
}: PageCtaProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={`${
        isDark
          ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800"
          : "bg-slate-50"
      } py-20 sm:py-24`}
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2
          className={`text-3xl font-bold tracking-tight sm:text-4xl ${
            isDark ? "text-white" : "text-slate-950"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-4 text-lg leading-8 ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {description}
          </p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href={primaryCta.href}
            className={`inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold shadow-sm transition-colors ${
              isDark
                ? "bg-cyan-500 text-white hover:bg-cyan-400"
                : "bg-slate-900 text-white hover:bg-slate-800"
            }`}
          >
            {primaryCta.label}
          </Link>
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className={`inline-flex items-center justify-center rounded-lg border px-6 py-3 text-sm font-semibold shadow-sm transition-colors ${
                isDark
                  ? "border-slate-600 bg-slate-800/50 text-slate-200 hover:bg-slate-700/50"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
