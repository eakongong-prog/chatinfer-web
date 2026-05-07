type WorkflowCardProps = {
  steps: { label: string; description: string }[];
  title?: string;
};

export function WorkflowCard({ steps, title }: WorkflowCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {title && (
        <h3 className="mb-5 text-sm font-semibold uppercase tracking-wide text-slate-500">
          {title}
        </h3>
      )}
      <div className="space-y-0">
        {steps.map((step, i) => (
          <div key={step.label} className="flex gap-4">
            {/* Timeline line */}
            <div className="flex flex-col items-center">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                {i + 1}
              </span>
              {i < steps.length - 1 && (
                <div className="mt-1 h-full w-px bg-slate-200" />
              )}
            </div>
            {/* Content */}
            <div className={`pb-6 ${i === steps.length - 1 ? "pb-0" : ""}`}>
              <p className="text-sm font-semibold text-slate-950">
                {step.label}
              </p>
              <p className="mt-0.5 text-sm leading-5 text-slate-500">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
