import type { Metadata } from "next";
import Link from "next/link";
import { ProductPageHero } from "@/components/product-page-hero";
import { SectionHeader } from "@/components/section-header";
import { PageCta } from "@/components/page-cta";
import { WorkflowCard } from "@/components/workflow-card";

export const metadata: Metadata = {
  title: "Use Cases - ChatInfer",
  description:
    "Explore how teams use ChatInfer for AI customer support, knowledge assistants, developer APIs, and more.",
  alternates: {
    canonical: "/use-cases",
  },
  openGraph: {
    title: "Use Cases | ChatInfer",
    description:
      "Explore how teams use ChatInfer for AI customer support, knowledge assistants, developer APIs, and more.",
    url: "https://chatinfer.com/use-cases",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Use Cases | ChatInfer",
    description:
      "Explore how teams use ChatInfer for AI customer support, knowledge assistants, developer APIs, and more.",
  },
};

const useCases = [
  {
    id: "customer-support",
    title: "AI Customer Support",
    problem:
      "Support teams spend hours answering the same questions. Customers expect instant, accurate responses — but building AI support from scratch is complex and time-consuming.",
    solution:
      "ChatInfer lets you deploy an AI support assistant that answers customer questions from your docs, help center, and product knowledge. The assistant handles common inquiries, escalates complex issues, and reduces repetitive tickets.",
    workflow: [
      "Connect your documentation and knowledge base",
      "Configure the chatbot for your support workflow",
      "Deploy the assistant on your website or app",
      "Monitor conversations and improve responses over time",
    ],
    cta: "Book a Demo",
    ctaHref: "/contact?intent=demo",
  },
  {
    id: "knowledge-base",
    title: "Internal Knowledge Assistant",
    problem:
      "Employees waste time searching across documents, policies, and tools for information. Knowledge is scattered and hard to access.",
    solution:
      "ChatInfer helps teams build an internal AI assistant that searches policies, documentation, and company knowledge through a secure conversational interface. Answers include source references for verification.",
    workflow: [
      "Upload internal documents and knowledge articles",
      "Configure access controls for sensitive content",
      "Deploy the assistant for your team",
      "Update knowledge bases as your content evolves",
    ],
    cta: "Request Early Access",
    ctaHref: "/contact?intent=access",
  },
  {
    id: "developer-api",
    title: "Developer AI API",
    problem:
      "Engineering teams managing multiple LLM providers deal with different SDKs, authentication, and rate limits. Switching models requires rewriting integration code.",
    solution:
      "ChatInfer provides a unified API for chat completions across multiple providers. Use one request format, one authentication method, and one dashboard for monitoring usage and cost.",
    workflow: [
      "Get your API key through early access",
      "Send chat completion requests with a single API call",
      "Monitor usage, latency, and cost from the dashboard",
      "Route traffic across models without changing code",
    ],
    cta: "View Docs",
    ctaHref: "/docs",
  },
  {
    id: "model-routing",
    title: "Model Routing and Cost Optimization",
    problem:
      "Different AI use cases need different models. Using expensive models for simple tasks wastes budget. Teams lack visibility into cost and performance across providers.",
    solution:
      "ChatInfer's model gateway lets you route requests to the best model for each use case. Configure routing rules based on cost, latency, or capability. Monitor usage patterns and optimize spending.",
    workflow: [
      "Connect multiple model providers to ChatInfer",
      "Configure routing rules for your use cases",
      "Monitor cost and latency from the dashboard",
      "Adjust routing to balance performance and budget",
    ],
    cta: "Request Early Access",
    ctaHref: "/contact?intent=access",
  },
  {
    id: "enterprise",
    title: "Enterprise AI Deployment",
    problem:
      "Enterprises need secure, compliant, and scalable AI infrastructure. Evaluating vendors, managing access controls, and planning deployment takes months.",
    solution:
      "ChatInfer provides enterprise-grade AI infrastructure with SSO/SAML, data retention controls, security reviews, and dedicated support. Early access users get deployment consultation and private beta discussion.",
    workflow: [
      "Schedule a deployment consultation",
      "Review security and compliance requirements",
      "Plan your AI workflow architecture",
      "Onboard your team with dedicated support",
    ],
    cta: "Book a Demo",
    ctaHref: "/contact?intent=demo",
  },
];

export default function UseCasesPage() {
  return (
    <>
      <ProductPageHero
        eyebrow="Use Cases"
        title="Use Cases for AI Teams"
        description="Explore how teams use ChatInfer to build reliable AI applications — from customer support to enterprise deployment."
        primaryCta={{ label: "Book a Demo", href: "/contact?intent=demo" }}
        secondaryCta={{ label: "Request Early Access", href: "/contact?intent=access" }}
        visual={
          <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 shadow-2xl">
            <div className="space-y-3">
              {[
                { label: "AI Customer Support", color: "text-blue-400" },
                { label: "Knowledge Assistant", color: "text-emerald-400" },
                { label: "Developer API", color: "text-amber-400" },
                { label: "Model Routing", color: "text-purple-400" },
                { label: "Enterprise Deployment", color: "text-cyan-400" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-lg border border-slate-600 bg-slate-800 px-4 py-3"
                >
                  <span className="flex h-2 w-2 rounded-full" style={{ backgroundColor: "currentColor" }} />
                  <span className={`text-sm font-medium ${item.color}`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* Anchor navigation */}
      <section className="border-b border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-3">
            {useCases.map((uc) => (
              <a
                key={uc.id}
                href={`#${uc.id}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-blue-200 hover:text-blue-700"
              >
                {uc.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Use case sections */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="space-y-16">
            {useCases.map((uc, index) => (
              <div
                key={uc.id}
                id={uc.id}
                className="scroll-mt-24"
              >
                <div className="grid items-start gap-10 lg:grid-cols-2">
                  {/* Left: Content */}
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                      Use case {index + 1}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-950">
                      {uc.title}
                    </h2>

                    <div className="mt-6">
                      <h3 className="text-sm font-semibold text-slate-950">
                        The problem
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {uc.problem}
                      </p>
                    </div>

                    <div className="mt-5">
                      <h3 className="text-sm font-semibold text-slate-950">
                        How ChatInfer helps
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {uc.solution}
                      </p>
                    </div>

                    <div className="mt-6">
                      <Link
                        href={uc.ctaHref}
                        className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
                      >
                        {uc.cta}
                      </Link>
                    </div>
                  </div>

                  {/* Right: Workflow visual */}
                  <WorkflowCard
                    title="Example workflow"
                    steps={uc.workflow.map((step) => ({
                      label: step,
                      description: "",
                    }))}
                  />
                </div>

                {index < useCases.length - 1 && (
                  <div className="mt-16 border-t border-slate-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Not sure which use case fits your team?"
        description="Book a demo and we'll help you find the right approach."
        primaryCta={{ label: "Book a Demo", href: "/contact?intent=demo" }}
        variant="dark"
      />
    </>
  );
}
