import type { Metadata } from "next";
import Link from "next/link";
import { SimplePageHero } from "@/components/simple-page-hero";

export const metadata: Metadata = {
  title: "Pricing - ChatInfer",
  description:
    "Simple pricing for teams building AI applications with ChatInfer.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Pricing | ChatInfer",
    description:
      "Simple pricing for teams building AI applications with ChatInfer.",
    url: "https://chatinfer.com/pricing",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing | ChatInfer",
    description:
      "Simple pricing for teams building AI applications with ChatInfer.",
  },
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/ month",
    description: "For individual builders and experiments.",
    cta: "Join Waitlist",
    href: "/contact?intent=waitlist",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/ month",
    description: "For startups and small teams.",
    cta: "Request Early Access",
    href: "/contact?intent=access",
    highlighted: true,
  },
  {
    name: "Business",
    price: "$149",
    period: "/ month",
    description: "For growing teams shipping production AI apps.",
    cta: "Book a Demo",
    href: "/contact?intent=demo",
    highlighted: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description:
      "For companies with security, compliance, and scale requirements.",
    cta: "Contact Sales",
    href: "/contact?intent=sales",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <SimplePageHero
        eyebrow="Pricing"
        title="Simple pricing for AI teams"
        description="Start free, scale as your AI applications grow."
      />

      <section className="bg-slate-50 pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border bg-white p-8 shadow-sm ${
                  plan.highlighted
                    ? "border-cyan-300 shadow-md"
                    : "border-slate-200"
                }`}
              >
                <h3 className="text-xl font-bold text-slate-950">
                  {plan.name}
                </h3>
                <div className="mt-3">
                  <span className="text-4xl font-bold text-slate-950">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-slate-500">
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {plan.description}
                </p>
                <Link
                  href={plan.href}
                  className={`mt-6 flex w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold shadow-sm transition-colors ${
                    plan.highlighted
                      ? "bg-cyan-500 text-white hover:bg-cyan-600"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
