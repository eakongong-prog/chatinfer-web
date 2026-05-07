import { WorkflowCard } from "@/components/workflow-card";

const steps = [
  {
    label: "Join early access",
    description: "Request access and tell us about your AI application or inference workflow.",
  },
  {
    label: "Create an API key",
    description: "Generate a project API key once your account is enabled.",
  },
  {
    label: "Send a chat completion request",
    description: "Use a familiar chat completions interface to send messages through ChatInfer.",
  },
  {
    label: "Monitor and iterate",
    description: "Track latency, cost, errors, usage, and user conversations as your application scales.",
  },
];

export function DocsQuickStart() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Quick start
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Quick start
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              A simple four-step flow for integrating ChatInfer into your
              application.
            </p>
          </div>
          <WorkflowCard title="Integration flow" steps={steps} />
        </div>
      </div>
    </section>
  );
}
