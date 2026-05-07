import type { Metadata } from "next";
import Link from "next/link";
import { ProductPageHero } from "@/components/product-page-hero";
import { SectionHeader } from "@/components/section-header";
import { PageCta } from "@/components/page-cta";

export const metadata: Metadata = {
  title: "Product - ChatInfer",
  description:
    "Unified AI inference, chatbot deployment, and knowledge base assistants in one platform.",
  alternates: {
    canonical: "/product",
  },
  openGraph: {
    title: "Product | ChatInfer",
    description:
      "Unified AI inference, chatbot deployment, and knowledge base assistants in one platform.",
    url: "https://chatinfer.com/product",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Product | ChatInfer",
    description:
      "Unified AI inference, chatbot deployment, and knowledge base assistants in one platform.",
  },
};

const pillars = [
  {
    id: "inference-api",
    title: "Inference API",
    description:
      "A unified API for chat completions across multiple LLM providers. Send one request, route to the best model, and monitor usage from a single dashboard.",
    href: "/product/inference-api",
    capabilities: [
      "Chat completion API with unified format",
      "Model routing across providers",
      "Usage monitoring and logs",
      "Error handling and fallbacks",
    ],
  },
  {
    id: "chatbot-builder",
    title: "Chatbot Builder",
    description:
      "Deploy AI chat assistants for customer support, internal tools, and product workflows without managing infrastructure.",
    href: "/product/chatbot-builder",
    capabilities: [
      "Embeddable chat UI",
      "Knowledge-based answers",
      "Conversation logs",
      "Human handoff workflows",
    ],
  },
  {
    id: "knowledge-base",
    title: "Knowledge Base Assistant",
    description:
      "Turn your documentation, FAQs, and internal knowledge into AI-powered answers that your team and customers can query naturally.",
    href: "/product/knowledge-base",
    capabilities: [
      "Document-based Q&A",
      "Source-aware answers",
      "Internal knowledge search",
      "RAG workflow support",
    ],
  },
  {
    id: "model-gateway",
    title: "Model Gateway",
    description:
      "Route inference requests across models, monitor cost and latency, and optimize your AI infrastructure without vendor lock-in.",
    href: "/product#model-gateway",
    capabilities: [
      "Multi-provider routing",
      "Cost and latency monitoring",
      "Fallback and failover",
      "Usage analytics",
    ],
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Get your API key",
    description:
      "Sign up for early access and receive your API key to start making requests.",
  },
  {
    step: "2",
    title: "Send your first request",
    description:
      "Use our unified API to send chat completion requests to any supported model.",
  },
  {
    step: "3",
    title: "Monitor and optimize",
    description:
      "Track usage, latency, and cost from the dashboard. Route traffic across models as needed.",
  },
  {
    step: "4",
    title: "Deploy and scale",
    description:
      "Launch chatbots, knowledge assistants, and AI features with confidence.",
  },
];

const reasons = [
  {
    title: "Unified developer experience",
    desc: "One API for multiple models. No more managing separate SDKs and authentication for each provider.",
  },
  {
    title: "Early access onboarding",
    desc: "Get priority access, direct feedback channels, and early feature previews before general availability.",
  },
  {
    title: "Built for production AI workflows",
    desc: "Reliable inference, built-in observability, and fallback routing designed for real applications.",
  },
  {
    title: "Designed for teams",
    desc: "Workspaces, usage logs, and team management features to collaborate on AI projects.",
  },
  {
    title: "Cost transparency",
    desc: "Monitor usage and cost across models. Optimize routing to balance performance and budget.",
  },
  {
    title: "No vendor lock-in",
    desc: "Switch between models and providers without rewriting your integration code.",
  },
];

export default function ProductPage() {
  return (
    <>
      <ProductPageHero
        eyebrow="ChatInfer Platform"
        title="One platform for AI inference, chatbots, and knowledge assistants"
        description="ChatInfer provides the building blocks for reliable AI inference, chatbot deployment, and knowledge-powered assistants — all through a unified platform."
        primaryCta={{ label: "Request Early Access", href: "/contact?intent=access" }}
        secondaryCta={{ label: "View Documentation", href: "/docs" }}
        visual={
          <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 shadow-2xl">
            {/* Platform architecture mockup */}
            <div className="space-y-4">
              {/* Top row: Apps */}
              <div className="flex justify-center gap-3">
                {["Your App", "Website", "Support"].map((app) => (
                  <div
                    key={app}
                    className="rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-xs font-medium text-slate-300"
                  >
                    {app}
                  </div>
                ))}
              </div>

              {/* Arrow down */}
              <div className="flex justify-center">
                <svg className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
                </svg>
              </div>

              {/* Middle: ChatInfer API */}
              <div className="rounded-xl border-2 border-cyan-500/50 bg-slate-900 p-4 text-center">
                <p className="text-sm font-bold text-cyan-400">ChatInfer API</p>
                <p className="mt-1 text-xs text-slate-400">Unified inference endpoint</p>
              </div>

              {/* Arrow down split */}
              <div className="flex justify-center gap-12">
                <svg className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
                </svg>
                <svg className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
                </svg>
              </div>

              {/* Bottom row: Services */}
              <div className="flex justify-center gap-3">
                {[
                  { label: "Models", color: "text-blue-400" },
                  { label: "Knowledge", color: "text-emerald-400" },
                  { label: "Analytics", color: "text-amber-400" },
                ].map((svc) => (
                  <div
                    key={svc.label}
                    className="rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-xs font-medium"
                  >
                    <span className={svc.color}>{svc.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        }
      />

      {/* Platform Overview */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Platform"
            title="Everything you need to ship AI chat applications"
            description="ChatInfer provides the building blocks for reliable AI inference, chatbot deployment, and knowledge-powered assistants."
          />

          {/* Four Pillars */}
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {pillars.map((pillar) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="text-xl font-bold text-slate-950 group-hover:text-blue-600">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {pillar.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {pillar.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <svg
                        className="mt-0.5 h-4 w-4 flex-none text-blue-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2.5"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m4.5 12.75 6 6 9-13.5"
                        />
                      </svg>
                      <span className="text-sm text-slate-600">{cap}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex text-sm font-semibold text-blue-600 group-hover:text-blue-700">
                  Learn more &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Workflow"
            title="How it works"
            description="Get started in minutes. Connect, build, deploy, and monitor your AI applications."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-base font-bold text-blue-700">
                  {item.step}
                </span>
                <h3 className="mt-4 font-semibold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Teams Use ChatInfer */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Why ChatInfer"
            title="Built for teams shipping AI"
            description="Teams choose ChatInfer for reliability, simplicity, and production-ready infrastructure."
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Ready to build with ChatInfer?"
        description="Join early access and start shipping AI features today."
        primaryCta={{ label: "Request Early Access", href: "/contact?intent=access" }}
        secondaryCta={{ label: "View Documentation", href: "/docs" }}
        variant="dark"
      />
    </>
  );
}
