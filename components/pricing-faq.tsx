const faqs = [
  {
    q: "Is ChatInfer free today?",
    a: "ChatInfer is currently in early access. Joining the waitlist is free, and selected users may receive preview access before paid plans are introduced.",
  },
  {
    q: "Do I need a credit card to join?",
    a: "No. You can join the early access waitlist without a credit card.",
  },
  {
    q: "Are these prices final?",
    a: "The listed prices are indicative for future paid plans and may change as the product evolves.",
  },
  {
    q: "Can I use ChatInfer for production apps?",
    a: "Production availability will depend on your access level, usage needs, and onboarding status.",
  },
  {
    q: "Do you offer enterprise options?",
    a: "Yes. Teams with security, compliance, custom deployment, or volume requirements can contact us for enterprise discussions.",
  },
];

export function PricingFaq() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Pricing FAQ
          </h2>
        </div>

        <div className="mt-14 space-y-6">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm open:shadow-md"
            >
              <summary className="flex cursor-pointer items-center justify-between text-sm font-semibold text-slate-950">
                {faq.q}
                <svg
                  className="h-5 w-5 flex-none text-slate-400 transition group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
