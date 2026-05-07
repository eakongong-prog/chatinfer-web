import type { Metadata } from "next";
import { PricingHero } from "@/components/pricing-hero";
import { PricingCard } from "@/components/pricing-card";
import { PricingComparison } from "@/components/pricing-comparison";
import { PricingFaq } from "@/components/pricing-faq";
import { PageCta } from "@/components/page-cta";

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
    features: [
      "Early access waitlist",
      "1 project",
      "Basic chatbot preview",
      "Community updates",
      "Limited usage preview",
    ],
    cta: "Join Waitlist",
    href: "/contact?intent=waitlist",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/ month",
    description: "For startups and small teams building AI features.",
    features: [
      "5 projects",
      "Unified chat completions API",
      "Knowledge base assistant",
      "Basic analytics",
      "Email support",
    ],
    cta: "Get Early Access",
    href: "/contact?intent=access",
    highlighted: true,
    badge: "Most popular",
  },
  {
    name: "Business",
    price: "$149",
    period: "/ month",
    description: "For growing teams shipping production AI apps.",
    features: [
      "Unlimited projects",
      "Smart model routing",
      "Team access",
      "Advanced observability",
      "Priority onboarding",
    ],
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
    features: [
      "Custom request volume",
      "Dedicated deployment options",
      "SSO and access controls",
      "Audit logs",
      "SLA and dedicated support",
    ],
    cta: "Contact Sales",
    href: "/contact?intent=sales",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <PricingHero />

      {/* Pricing Cards */}
      <section className="bg-slate-50 pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </div>
        </div>
      </section>

      <PricingComparison />
      <PricingFaq />

      <PageCta
        title="Ready to build with ChatInfer?"
        description="Join the waitlist or book a demo to discuss your AI application, inference workflow, or chatbot use case."
        primaryCta={{ label: "Join Waitlist", href: "/contact?intent=access" }}
        secondaryCta={{ label: "Book a Demo", href: "/contact?intent=demo" }}
        variant="dark"
      />
    </>
  );
}
