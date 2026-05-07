import type { Metadata } from "next";
import Link from "next/link";
import { ProductPageHero } from "@/components/product-page-hero";
import { SectionHeader } from "@/components/section-header";
import { PageCta } from "@/components/page-cta";
import { CodeBlockCard } from "@/components/code-block-card";
import { WorkflowCard } from "@/components/workflow-card";

export const metadata: Metadata = {
  title: "Inference API - ChatInfer",
  description:
    "Build AI features with a unified API for reliable chat completions and inference workflows.",
  alternates: {
    canonical: "/product/inference-api",
  },
  openGraph: {
    title: "Inference API | ChatInfer",
    description:
      "Build AI features with a unified API for reliable chat completions and inference workflows.",
    url: "https://chatinfer.com/product/inference-api",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inference API | ChatInfer",
    description:
      "Build AI features with a unified API for reliable chat completions and inference workflows.",
  },
};

const capabilities = [
  {
    title: "Chat completion API",
    desc: "A single, unified API for sending chat completion requests to multiple LLM providers. No need to manage separate SDKs or authentication.",
  },
  {
    title: "Unified request format",
    desc: "Use the same request format regardless of the underlying model. Switch between providers without changing your integration code.",
  },
  {
    title: "Usage monitoring",
    desc: "Track request volume, latency, token usage, and cost from a single dashboard. Understand how your AI features are performing.",
  },
  {
    title: "Error handling",
    desc: "Built-in error handling with clear error codes, automatic retries, and fallback routing to keep your application reliable.",
  },
  {
    title: "Model routing",
    desc: "Route requests to the best model for each use case. Configure routing rules based on cost, latency, or model capability.",
  },
  {
    title: "Early access API keys",
    desc: "Early access users receive API keys with generous rate limits for testing and development before general availability.",
  },
];

const workflowSteps = [
  {
    label: "Authenticate",
    description: "Include your API key in the Authorization header.",
  },
  {
    label: "Send request",
    description: "Send a chat completion request with model, messages, and parameters.",
  },
  {
    label: "Receive response",
    description: "Get back the model's response with token usage metadata.",
  },
  {
    label: "Monitor usage",
    description: "Track requests, latency, and cost from the dashboard.",
  },
];

export default function InferenceApiPage() {
  return (
    <>
      <ProductPageHero
        eyebrow="Product"
        title="AI Inference API"
        description="Build AI features with a unified API for reliable chat completions and inference workflows. One endpoint, multiple models, full observability."
        primaryCta={{ label: "View Docs", href: "/docs" }}
        secondaryCta={{ label: "Request API Access", href: "/contact?intent=access" }}
        visual={
          <CodeBlockCard
            label="request.sh"
            code={`curl https://api.chatinfer.com/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Explain AI inference in one sentence."}
    ],
    "temperature": 0.7
  }'`}
          />
        }
      />

      {/* Why a unified inference API */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Why unified"
            title="One API for every model"
            description="Stop managing separate SDKs, authentication, and rate limits for each LLM provider. ChatInfer gives you a single endpoint that routes to the best model for your use case."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-lg font-bold text-slate-950">Without ChatInfer</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Multiple SDKs and authentication methods",
                  "Inconsistent request formats across providers",
                  "No centralized usage or cost tracking",
                  "Manual fallback handling on errors",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg className="mt-0.5 h-4 w-4 flex-none text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                    <span className="text-sm text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 shadow-sm">
              <h3 className="text-lg font-bold text-emerald-900">With ChatInfer</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "One API key, one authentication method",
                  "Unified request format for all models",
                  "Centralized dashboard for usage and cost",
                  "Automatic retries and fallback routing",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg className="mt-0.5 h-4 w-4 flex-none text-emerald-600" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span className="text-sm text-emerald-800">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* API Capabilities */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Capabilities"
            title="API capabilities"
            description="Everything you need to build reliable AI-powered features."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-semibold text-slate-950">{cap.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request / Response Example */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Example"
            title="Request and response"
            description="Send a chat completion request and get a structured response with token usage."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold text-slate-700">Request</p>
              <CodeBlockCard
                label="POST /v1/chat/completions"
                code={`{
  "model": "gpt-4o",
  "messages": [
    {
      "role": "system",
      "content": "You are a helpful assistant."
    },
    {
      "role": "user",
      "content": "What is AI inference?"
    }
  ],
  "temperature": 0.7,
  "max_tokens": 150
}`}
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-slate-700">Response</p>
              <CodeBlockCard
                label="200 OK"
                code={`{
  "id": "chatcmpl-abc123",
  "model": "gpt-4o",
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": "AI inference is the process of a trained machine learning model making predictions or generating outputs based on new input data."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 28,
    "completion_tokens": 24,
    "total_tokens": 52
  }
}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                eyebrow="Workflow"
                title="How it works"
                description="Get started with the ChatInfer Inference API in four steps."
                align="left"
              />
            </div>
            <WorkflowCard
              title="Inference workflow"
              steps={workflowSteps}
            />
          </div>
        </div>
      </section>

      {/* Reliability */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Reliability"
            title="Built for production"
            description="Your AI features need to be reliable. ChatInfer handles the infrastructure so you can focus on building."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Automatic retries", desc: "Transient failures are retried automatically with exponential backoff." },
              { title: "Fallback routing", desc: "If a model is unavailable, requests are routed to a fallback model." },
              { title: "Rate limiting", desc: "Clear rate limits with informative headers and graceful degradation." },
              { title: "Observability", desc: "Monitor request status, latency, and error rates from the dashboard." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Start building with the Inference API"
        description="Get your API key and start shipping AI features today."
        primaryCta={{ label: "Request API Access", href: "/contact?intent=access" }}
        secondaryCta={{ label: "View Documentation", href: "/docs" }}
        variant="dark"
      />
    </>
  );
}
