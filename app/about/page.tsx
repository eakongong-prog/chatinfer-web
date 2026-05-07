import type { Metadata } from "next";
import Link from "next/link";
import { ProductPageHero } from "@/components/product-page-hero";
import { SectionHeader } from "@/components/section-header";
import { PageCta } from "@/components/page-cta";

export const metadata: Metadata = {
  title: "About - ChatInfer",
  description:
    "ChatInfer helps teams build reliable AI chat applications without managing fragmented inference tools.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | ChatInfer",
    description:
      "ChatInfer helps teams build reliable AI chat applications without managing fragmented inference tools.",
    url: "https://chatinfer.com/about",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "About | ChatInfer",
    description:
      "ChatInfer helps teams build reliable AI chat applications without managing fragmented inference tools.",
  },
};

const principles = [
  {
    title: "Reliability first",
    desc: "AI features must work consistently. We prioritize robust infrastructure, clear error handling, and production-ready reliability.",
  },
  {
    title: "Developer-friendly APIs",
    desc: "APIs should be simple, consistent, and well-documented. We believe in reducing complexity, not adding to it.",
  },
  {
    title: "Clear observability",
    desc: "Teams need visibility into how their AI features perform. Usage, cost, and latency should be transparent and actionable.",
  },
  {
    title: "Responsible data handling",
    desc: "We take data privacy and security seriously. Your data stays yours, and we design our systems with privacy in mind.",
  },
  {
    title: "Practical AI workflows",
    desc: "AI should solve real problems. We focus on practical, deployable workflows that teams can ship today.",
  },
];

const roadmap = [
  { phase: "Phase 1", label: "API Access", status: "In progress" },
  { phase: "Phase 2", label: "Chatbot Deployment Preview", status: "Upcoming" },
  { phase: "Phase 3", label: "Knowledge Base Assistant", status: "Upcoming" },
  { phase: "Phase 4", label: "Usage Dashboard", status: "Upcoming" },
  { phase: "Phase 5", label: "Model Routing", status: "Planned" },
];

export default function AboutPage() {
  return (
    <>
      <ProductPageHero
        eyebrow="About"
        title="About ChatInfer"
        description="Helping teams build reliable AI chat applications without managing fragmented inference tools."
        primaryCta={{ label: "Request Early Access", href: "/contact?intent=access" }}
        secondaryCta={{ label: "View Documentation", href: "/docs" }}
      />

      {/* Mission */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Mission
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Make AI inference accessible for every team
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            We believe every team should be able to build AI-powered features without
            becoming infrastructure experts. ChatInfer provides the platform, so you
            can focus on building great products.
          </p>
        </div>
      </section>

      {/* What we are building */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="What we are building"
            title="A unified platform for AI applications"
            description="ChatInfer brings together inference APIs, chatbot deployment, knowledge assistants, and model gateway workflows."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Inference APIs",
                desc: "A unified API for chat completions across multiple LLM providers with usage monitoring and model routing.",
              },
              {
                title: "Chatbot Deployment",
                desc: "Deploy AI chat assistants for customer support, internal tools, and product workflows.",
              },
              {
                title: "Knowledge Assistants",
                desc: "Turn documentation and internal knowledge into AI-powered answers with source references.",
              },
              {
                title: "Model Gateway",
                desc: "Route requests across models, monitor cost and latency, and optimize AI infrastructure.",
              },
              {
                title: "Usage Analytics",
                desc: "Track request volume, token usage, latency, and cost from a single dashboard.",
              },
              {
                title: "Team Workspaces",
                desc: "Collaborate with your team on AI projects with shared workspaces and access controls.",
              },
            ].map((item) => (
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

      {/* Who it is for */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Who it is for"
            title="Built for developers, startups, and teams"
            description="ChatInfer is designed for anyone building AI-powered applications."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Developers",
                desc: "Building AI features and need a reliable, unified API.",
              },
              {
                title: "Startups",
                desc: "Shipping AI products and need infrastructure that scales.",
              },
              {
                title: "Support Teams",
                desc: "Exploring AI assistants to reduce ticket volume.",
              },
              {
                title: "Enterprises",
                desc: "Evaluating LLM infrastructure for production deployment.",
              },
            ].map((item) => (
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

      {/* Principles */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Principles"
            title="How we build"
            description="These principles guide every decision we make."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-semibold text-slate-950">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeader
            eyebrow="Roadmap"
            title="Early access roadmap"
            description="Here's what we're building and what's coming next."
          />
          <div className="mt-14 space-y-0">
            {roadmap.map((item, i) => (
              <div key={item.phase} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                    {i + 1}
                  </span>
                  {i < roadmap.length - 1 && (
                    <div className="mt-1 h-full w-px bg-slate-200" />
                  )}
                </div>
                <div className="flex flex-1 items-center justify-between pb-8">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500">{item.phase}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      item.status === "In progress"
                        ? "bg-blue-100 text-blue-700"
                        : item.status === "Upcoming"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Join us on this journey"
        description="Early access users get priority access, direct feedback channels, and early feature previews."
        primaryCta={{ label: "Request Early Access", href: "/contact?intent=access" }}
        variant="dark"
      />
    </>
  );
}
