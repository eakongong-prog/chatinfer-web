import type { Metadata } from "next";
import Link from "next/link";
import { ProductPageHero } from "@/components/product-page-hero";
import { SectionHeader } from "@/components/section-header";
import { PageCta } from "@/components/page-cta";
import { ChatMockup } from "@/components/chat-mockup";
import { WorkflowCard } from "@/components/workflow-card";

export const metadata: Metadata = {
  title: "Knowledge Base Assistant - ChatInfer",
  description:
    "Turn your documentation and internal knowledge into AI-powered answers.",
  alternates: {
    canonical: "/product/knowledge-base",
  },
  openGraph: {
    title: "Knowledge Base Assistant | ChatInfer",
    description:
      "Turn your documentation and internal knowledge into AI-powered answers.",
    url: "https://chatinfer.com/product/knowledge-base",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Knowledge Base Assistant | ChatInfer",
    description:
      "Turn your documentation and internal knowledge into AI-powered answers.",
  },
};

const features = [
  {
    title: "Document-based Q&A",
    desc: "Upload documentation, FAQs, and knowledge articles. Your AI assistant answers questions based on your content.",
  },
  {
    title: "Source-aware answers",
    desc: "Every answer includes references to the source documents, so users can verify and explore the original content.",
  },
  {
    title: "Internal knowledge search",
    desc: "Help employees search policies, procedures, and internal knowledge through a secure conversational interface.",
  },
  {
    title: "RAG workflow support",
    desc: "Built on retrieval-augmented generation principles for accurate, grounded, and context-aware responses.",
  },
  {
    title: "Team access controls",
    desc: "Manage who can access which knowledge bases. Keep sensitive information secure while making knowledge accessible.",
  },
];

const workflowSteps = [
  {
    label: "Upload documents",
    description: "Upload PDFs, markdown files, or connect web pages as knowledge sources.",
  },
  {
    label: "Index content",
    description: "The system indexes your content for AI-powered retrieval and search.",
  },
  {
    label: "Ask questions",
    description: "Users ask questions in natural language and get grounded answers.",
  },
  {
    label: "Return answers with sources",
    description: "Every answer includes source references for verification and exploration.",
  },
];

const useCaseItems = [
  {
    title: "Internal policies",
    desc: "Help employees find company policies, procedures, and guidelines instantly.",
  },
  {
    title: "Product documentation",
    desc: "Turn your product docs into an interactive Q&A assistant for users.",
  },
  {
    title: "Support FAQ",
    desc: "Reduce support tickets by letting customers find answers from your FAQ knowledge base.",
  },
  {
    title: "Engineering notes",
    desc: "Make internal engineering documentation searchable through natural language queries.",
  },
];

export default function KnowledgeBasePage() {
  return (
    <>
      <ProductPageHero
        eyebrow="Product"
        title="Knowledge Base Assistant"
        description="Turn your documentation and internal knowledge into AI-powered answers. Upload documents, ask questions, get grounded responses with source references."
        primaryCta={{ label: "Request Early Access", href: "/contact?intent=access" }}
        visual={
          <ChatMockup
            messages={[
              { role: "user", content: "What is our refund policy?" },
              {
                role: "assistant",
                content: "Our refund policy allows full refunds within 30 days of purchase. Enterprise contracts have a 14-day evaluation period before billing begins.",
                sources: ["Refund Policy", "Enterprise Terms"],
              },
            ]}
          />
        }
      />

      {/* Turn docs into answers */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Overview"
            title="Turn your docs into answers"
            description="Stop searching through documents. Connect your knowledge base and let your team ask questions in natural language."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-semibold text-slate-950">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How knowledge retrieval works */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                eyebrow="How it works"
                title="Knowledge retrieval workflow"
                description="Upload, index, ask, and get grounded answers with source references."
                align="left"
              />
            </div>
            <WorkflowCard
              title="Retrieval workflow"
              steps={workflowSteps}
            />
          </div>
        </div>
      </section>

      {/* Source-aware answer example */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Example"
            title="Answers with sources"
            description="Every response includes references to the original documents, so users can verify and explore further."
          />
          <div className="mt-14 mx-auto max-w-lg">
            <ChatMockup
              messages={[
                { role: "user", content: "How do I reset my password?" },
                {
                  role: "assistant",
                  content: "To reset your password, go to Settings > Account > Password. Enter your current password, then your new password, and click Save. You'll receive a confirmation email.",
                  sources: ["Account Settings Guide", "Security FAQ"],
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Use cases"
            title="Knowledge base for every team"
            description="From internal policies to product documentation, make your knowledge accessible."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {useCaseItems.map((uc) => (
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

      <PageCta
        title="Turn your knowledge into answers"
        description="Upload your docs and start asking questions today."
        primaryCta={{ label: "Request Early Access", href: "/contact?intent=access" }}
        variant="dark"
      />
    </>
  );
}
