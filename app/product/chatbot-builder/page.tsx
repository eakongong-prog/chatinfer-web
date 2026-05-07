import type { Metadata } from "next";
import Link from "next/link";
import { ProductPageHero } from "@/components/product-page-hero";
import { SectionHeader } from "@/components/section-header";
import { PageCta } from "@/components/page-cta";
import { ChatMockup } from "@/components/chat-mockup";
import { WorkflowCard } from "@/components/workflow-card";

export const metadata: Metadata = {
  title: "Chatbot Builder - ChatInfer",
  description:
    "Deploy AI chat assistants for your product, website, or internal knowledge workflows.",
  alternates: {
    canonical: "/product/chatbot-builder",
  },
  openGraph: {
    title: "Chatbot Builder | ChatInfer",
    description:
      "Deploy AI chat assistants for your product, website, or internal knowledge workflows.",
    url: "https://chatinfer.com/product/chatbot-builder",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chatbot Builder | ChatInfer",
    description:
      "Deploy AI chat assistants for your product, website, or internal knowledge workflows.",
  },
};

const useCases = [
  {
    title: "Website assistant",
    desc: "Add an AI chat widget to your website that answers visitor questions based on your documentation and product knowledge.",
  },
  {
    title: "Customer support chatbot",
    desc: "Deploy a support assistant that handles common inquiries, escalates complex issues, and reduces repetitive tickets.",
  },
  {
    title: "Internal team assistant",
    desc: "Help employees find information across internal documents, policies, and knowledge bases through a conversational interface.",
  },
  {
    title: "FAQ assistant",
    desc: "Turn your FAQ into an interactive AI assistant that provides instant, accurate answers to common questions.",
  },
];

const features = [
  "Embeddable chat UI — add a chat widget to any website or web app",
  "Knowledge-based answers — connect your docs and data for grounded responses",
  "Conversation logs — review and analyze chat history",
  "Human handoff — escalate to a human agent when needed",
  "Team onboarding — get started with guided setup and templates",
];

const workflowSteps = [
  {
    label: "Add knowledge",
    description: "Connect your documentation, FAQs, or knowledge base as the assistant's source of truth.",
  },
  {
    label: "Configure behavior",
    description: "Set the assistant's tone, response style, and escalation rules.",
  },
  {
    label: "Embed assistant",
    description: "Add the chat widget to your website or app with a single snippet.",
  },
  {
    label: "Review conversations",
    description: "Monitor chat logs, review responses, and improve the assistant over time.",
  },
];

export default function ChatbotBuilderPage() {
  return (
    <>
      <ProductPageHero
        eyebrow="Product"
        title="Chatbot Builder"
        description="Deploy AI chat assistants for your product, website, or internal knowledge workflows. No infrastructure management required."
        primaryCta={{ label: "Request Early Access", href: "/contact?intent=access" }}
        visual={
          <ChatMockup
            messages={[
              { role: "user", content: "How do I connect my documentation?" },
              {
                role: "assistant",
                content: "You can connect documentation sources like PDFs, markdown files, and web pages. Once connected, the assistant will answer questions based on your content.",
                sources: ["Getting Started Guide", "API Reference"],
              },
              { role: "user", content: "Can I customize the chat widget?" },
              {
                role: "assistant",
                content: "Yes! You can customize colors, position, greeting messages, and response behavior from the dashboard.",
              },
            ]}
          />
        }
      />

      {/* Build assistants for different surfaces */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Use cases"
            title="Build assistants for every surface"
            description="Deploy AI chat experiences wherever your users need them."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {useCases.map((uc) => (
              <div
                key={uc.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-semibold text-slate-950">{uc.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {uc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chatbot workflow */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                eyebrow="Workflow"
                title="How to build a chatbot"
                description="From knowledge to deployment in four steps."
                align="left"
              />
            </div>
            <WorkflowCard
              title="Chatbot workflow"
              steps={workflowSteps}
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Features"
            title="Everything you need"
            description="Build, deploy, and improve AI chat assistants with confidence."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start gap-3">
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
                  <span className="text-sm text-slate-600">{feature}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Example use case */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Example"
            title="See it in action"
            description="A customer asks a question, the assistant finds the answer from your knowledge base, and responds with sources."
          />
          <div className="mt-14 mx-auto max-w-lg">
            <ChatMockup
              messages={[
                { role: "user", content: "What are your business hours?" },
                {
                  role: "assistant",
                  content: "Our business hours are Monday through Friday, 9:00 AM to 6:00 PM EST. We also offer 24/7 support for enterprise customers.",
                  sources: ["Support Policy", "Enterprise FAQ"],
                },
              ]}
            />
          </div>
        </div>
      </section>

      <PageCta
        title="Build your first chatbot"
        description="Join early access and start deploying AI chat assistants today."
        primaryCta={{ label: "Request Early Access", href: "/contact?intent=access" }}
        variant="dark"
      />
    </>
  );
}
