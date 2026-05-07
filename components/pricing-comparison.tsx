const rows = [
  { label: "Projects", free: "1", pro: "5", business: "Unlimited", enterprise: "Custom" },
  { label: "Monthly requests", free: "1,000", pro: "50,000", business: "500,000", enterprise: "Custom" },
  { label: "Unified API", free: true, pro: true, business: true, enterprise: true },
  { label: "Knowledge base", free: false, pro: true, business: true, enterprise: true },
  { label: "Smart routing", free: false, pro: false, business: true, enterprise: true },
  { label: "Analytics", free: "Basic", pro: "Basic", business: "Advanced", enterprise: "Advanced" },
  { label: "Team access", free: false, pro: false, business: true, enterprise: true },
  { label: "Priority support", free: false, pro: false, business: true, enterprise: true },
  { label: "SSO", free: false, pro: false, business: false, enterprise: true },
  { label: "SLA", free: false, pro: false, business: false, enterprise: true },
];

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <svg className="mx-auto h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
      </svg>
    ) : (
      <svg className="mx-auto h-4 w-4 text-slate-300" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
      </svg>
    );
  }
  return <span className="text-sm text-slate-600">{value}</span>;
}

export function PricingComparison() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Comparison
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Compare plans
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Choose the level of access and support that fits your stage.
          </p>
        </div>

        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="pb-4 text-left text-sm font-semibold text-slate-500">Feature</th>
                <th className="pb-4 text-center text-sm font-semibold text-slate-500">Free</th>
                <th className="pb-4 text-center text-sm font-semibold text-slate-500">Pro</th>
                <th className="pb-4 text-center text-sm font-semibold text-cyan-700">Business</th>
                <th className="pb-4 text-center text-sm font-semibold text-slate-500">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-slate-100">
                  <td className="py-3.5 pr-4 text-sm font-medium text-slate-900">{row.label}</td>
                  <td className="py-3.5 text-center"><Cell value={row.free} /></td>
                  <td className="py-3.5 text-center"><Cell value={row.pro} /></td>
                  <td className="py-3.5 text-center"><Cell value={row.business} /></td>
                  <td className="py-3.5 text-center"><Cell value={row.enterprise} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
