import Link from "next/link";

const plans = [
  {
    name: "Free Preview",
    description:
      "For individual developers exploring ChatInfer.",
    features: [
      "Early access waitlist",
      "API preview examples",
      "Chatbot builder updates",
      "Community launch access",
    ],
    cta: "Join Waitlist",
    href: "/contact?intent=waitlist",
    highlighted: false,
  },
  {
    name: "Builder",
    description:
      "For founders and small teams building AI chat apps.",
    features: [
      "Unified inference API preview",
      "Model routing roadmap access",
      "Usage dashboard preview",
      "Priority onboarding invite",
    ],
    cta: "Request Access",
    href: "/contact?intent=access",
    highlighted: true,
  },
  {
    name: "Business",
    description:
      "For teams planning production AI workflows.",
    features: [
      "Team chatbot use cases",
      "Knowledge base assistant roadmap",
      "Deployment consultation",
      "Private beta discussion",
    ],
    cta: "Book a Demo",
    href: "/contact?intent=demo",

    highlighted: false,
  },
];

export function PricingPreviewSection() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Early Access
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Start building with ChatInfer for free
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Join the early access program to test unified AI inference, chatbot
            deployment, and model routing before public launch.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border bg-white p-8 shadow-sm ${
                plan.highlighted
                  ? "border-cyan-300 shadow-md"
                  : "border-slate-200"
              }`}
            >
              {/* Recommended badge */}
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex rounded-full bg-cyan-500 px-4 py-1 text-xs font-semibold text-white shadow-sm">
                    Recommended
                  </span>
                </div>
              )}

              <h3 className="text-xl font-bold text-slate-950">{plan.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {plan.description}
              </p>

              {/* Features list */}
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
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

              {/* CTA */}
              <Link
                href={plan.href}
                className={`mt-8 flex w-full items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold shadow-sm transition-colors ${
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
  );
}
