import Link from "next/link";

type PricingCardProps = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  highlighted?: boolean;
  badge?: string;
};

export function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  href,
  highlighted = false,
  badge,
}: PricingCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border bg-white p-8 shadow-sm ${
        highlighted ? "border-cyan-300 shadow-lg ring-1 ring-cyan-200" : "border-slate-200"
      }`}
    >
      {badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-cyan-500 px-4 py-1 text-xs font-semibold text-white shadow-sm">
          {badge}
        </span>
      )}

      <h3 className="text-xl font-bold text-slate-950">{name}</h3>
      <div className="mt-3">
        <span className="text-4xl font-bold text-slate-950">{price}</span>
        {period && <span className="ml-1 text-sm text-slate-500">{period}</span>}
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>

      <ul className="mt-6 flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <svg
              className="mt-0.5 h-4 w-4 flex-none text-blue-600"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
            <span className="text-sm text-slate-600">{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href={href}
        className={`mt-6 flex w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold shadow-sm transition-colors ${
          highlighted
            ? "bg-cyan-500 text-white hover:bg-cyan-400"
            : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
        }`}
      >
        {cta}
      </Link>

      <p className="mt-3 text-xs leading-5 text-slate-400">
        Early access limits may change before general availability.
      </p>
    </div>
  );
}
