const faqs = [
  {
    question: "Is ChatInfer available today?",
    answer:
      "ChatInfer is currently in early access. You can join the waitlist to receive product updates, API preview access, and onboarding invitations.",
  },
  {
    question: "Is ChatInfer free to start?",
    answer:
      "Yes. Early access is free to join. Paid plans may be introduced later as production features, usage limits, and team capabilities become available.",
  },
  {
    question: "What can I build with ChatInfer?",
    answer:
      "You can use ChatInfer to plan and build AI chat applications, customer support assistants, internal knowledge assistants, and developer-facing inference workflows.",
  },
  {
    question: "Will ChatInfer support OpenAI-compatible APIs?",
    answer:
      "Our goal is to provide a familiar chat completions interface so developers can connect applications with minimal changes.",
  },
  {
    question: "Does ChatInfer include a chatbot builder?",
    answer:
      "The chatbot builder is part of the product roadmap. Early users can help shape deployment flows, knowledge base features, and integration priorities.",
  },
  {
    question: "How do I get access?",
    answer:
      "Join the waitlist or request access through the contact page. We will prioritize builders, small teams, and businesses with clear AI chatbot or inference use cases.",
  },
];

export function FaqSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left: Header */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Everything you need to know about ChatInfer early access.
            </p>
          </div>

          {/* Right: FAQ list */}
          <div>
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-slate-200 py-6 first:pt-0 last:border-b-0"
              >
                <h3 className="text-lg font-semibold text-slate-950">
                  {faq.question}
                </h3>
                <p className="mt-2 leading-7 text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
