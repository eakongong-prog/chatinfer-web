import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type UseCaseCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
};

export function UseCaseCard({
  title,
  description,
  icon: Icon,
  href,
}: UseCaseCardProps) {
  return (
    <Link
      href={href}
      className="block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-blue-600">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <span className="mt-5 inline-flex text-sm font-semibold text-blue-600">
        Learn more &rarr;
      </span>
    </Link>
  );
}
