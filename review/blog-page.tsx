import type { Metadata } from "next";
import Link from "next/link";
import { SimplePageHero } from "@/components/simple-page-hero";

export const metadata: Metadata = {
  title: "Blog - ChatInfer",
  description:
    "Guides and insights about AI inference, chatbot development, RAG, and LLM applications.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog | ChatInfer",
    description:
      "Guides and insights about AI inference, chatbot development, RAG, and LLM applications.",
    url: "https://chatinfer.com/blog",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | ChatInfer",
    description:
      "Guides and insights about AI inference, chatbot development, RAG, and LLM applications.",
  },
};

const articles = [
  "What is AI Inference?",
  "How to Build a Knowledge Base Chatbot",
  "RAG vs Fine-tuning: Which Should You Choose?",
  "How to Reduce LLM API Costs",
  "Building Reliable AI Customer Support",
  "Choosing the Right LLM for Your Application",
];

export default function BlogPage() {
  return (
    <>
      <SimplePageHero
        eyebrow="Blog"
        title="ChatInfer Blog"
        description="Guides, product updates, and technical notes on AI inference and chatbot development."
      />

      <section className="bg-slate-50 pb-20 sm:pb-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <div
                key={article}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-950">
                  {article}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Article coming soon.
                </p>
                <span className="mt-4 inline-flex text-sm font-semibold text-slate-400">
                  Coming soon
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
