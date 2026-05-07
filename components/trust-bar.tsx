const trustItems = [
  "Unified API",
  "Low Latency",
  "Knowledge Base",
  "Enterprise Ready",
];

export function TrustBar() {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <p className="text-center text-sm text-slate-600 md:text-left">
            Built for developers, startups, and teams building production-grade
            AI applications.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {trustItems.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
