import {
  Headphones,
  Code2,
  BookOpenText,
  Bot,
  CheckCircle2,
} from "lucide-react";
import { UseCaseCard } from "@/components/use-case-card";

const useCases = [
  {
    title: "AI Customer Support",
    description:
      "Deploy AI support assistants that answer customer questions from your docs, help center, and product knowledge.",
    icon: Headphones,
    href: "/use-cases#customer-support",
  },
  {
    title: "Developer AI APIs",
    description:
      "Give your engineering team one reliable endpoint for routing requests across multiple AI models and providers.",
    icon: Code2,
    href: "/use-cases#developer-api",
  },
  {
    title: "Internal Knowledge Assistant",
    description:
      "Help employees search policies, documents, and internal data through a secure conversational interface.",
    icon: BookOpenText,
    href: "/use-cases#knowledge-base",
  },
  {
    title: "AI Agent Workflows",
    description:
      "Build agent workflows that reason over data, call tools, and automate repeatable business processes.",
    icon: Bot,
    href: "/use-cases#model-routing",
  },
];

const benefits = [
  "Reduce support workload",
  "Ship AI features faster",
  "Keep knowledge grounded and secure",
];

export function UseCasesSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.4fr] lg:items-start">
        {/* Left: Copy */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Use cases
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Built for real AI use cases
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Launch production-ready AI experiences across support, internal
            knowledge, developer platforms, and agent workflows.
          </p>

          {/* Benefits list */}
          <ul className="mt-8 space-y-3">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-3 text-sm font-medium text-slate-700"
              >
                <CheckCircle2 className="h-5 w-5 text-blue-600" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Use case cards */}
        <div className="grid gap-5 sm:grid-cols-2">
          {useCases.map((useCase) => (
            <UseCaseCard key={useCase.title} {...useCase} />
          ))}
        </div>
      </div>
    </section>
  );
}
