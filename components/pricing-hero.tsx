import Link from "next/link";

export function PricingHero() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          Pricing
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          Simple pricing for teams building AI applications
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          Start with early access, then scale as your AI chat applications,
          inference usage, and team workflows grow.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-700">
          <svg className="h-4 w-4 flex-none" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
          </svg>
          Early access is currently free to join. Paid plans may be introduced
          as production features become available.
        </div>
      </div>
    </section>
  );
}
