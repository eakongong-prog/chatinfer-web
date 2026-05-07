const sections = [
  {
    title: "Getting Started",
    desc: "Learn the basics of integrating ChatInfer into your application.",
    status: "Preview" as const,
  },
  {
    title: "Authentication",
    desc: "How to authenticate your API requests securely.",
    status: "Preview" as const,
  },
  {
    title: "Chat Completions",
    desc: "Send and receive chat completion requests.",
    status: "Preview" as const,
  },
  {
    title: "Knowledge Base",
    desc: "Connect your knowledge sources for grounded AI answers.",
    status: "Coming soon" as const,
  },
  {
    title: "Model Routing",
    desc: "Route requests across models based on cost and latency.",
    status: "Coming soon" as const,
  },
  {
    title: "Webhooks",
    desc: "Receive real-time events from the ChatInfer platform.",
    status: "Coming soon" as const,
  },
  {
    title: "SDKs",
    desc: "Official client libraries for popular programming languages.",
    status: "Coming soon" as const,
  },
  {
    title: "Rate Limits",
    desc: "Understanding API rate limits and best practices.",
    status: "Coming soon" as const,
  },
];

export function DocsSectionsGrid() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Documentation
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Explore the docs
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            The full documentation set is being prepared for early access users.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map((section) => (
            <div
              key={section.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-slate-950">
                  {section.title}
                </h3>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    section.status === "Preview"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {section.status}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {section.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
