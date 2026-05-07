import {
  Cpu,
  Bot,
  BookOpenText,
  Route,
} from "lucide-react";
import { FeatureCard } from "@/components/feature-card";

const features = [
  {
    title: "Inference API",
    description:
      "One API for chat completions across multiple LLM providers. Unified request format, model routing, and usage monitoring.",
    icon: Cpu,
    href: "/product/inference-api",
  },
  {
    title: "Chatbot Builder",
    description:
      "Deploy AI chat assistants for customer support, internal tools, and product workflows without managing infrastructure.",
    icon: Bot,
    href: "/product/chatbot-builder",
  },
  {
    title: "Knowledge Base Assistant",
    description:
      "Turn your documentation and internal knowledge into AI-powered answers with source references and RAG workflows.",
    icon: BookOpenText,
    href: "/product/knowledge-base",
  },
  {
    title: "Model Gateway",
    description:
      "Route inference requests across models, monitor cost and latency, and optimize your AI infrastructure.",
    icon: Route,
    href: "/product#model-gateway",
  },
];

export function FeaturesSection() {
  return (
    <section id="product" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Platform
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Everything you need to ship AI chat applications
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            ChatInfer provides the building blocks for reliable AI inference,
            chatbot deployment, and knowledge-powered assistants.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
