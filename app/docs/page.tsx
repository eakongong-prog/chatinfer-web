import type { Metadata } from "next";
import Link from "next/link";
import { DocsHero } from "@/components/docs-hero";
import { DocsQuickStart } from "@/components/docs-quick-start";
import { DocsSectionsGrid } from "@/components/docs-sections-grid";
import { CodeBlockCard } from "@/components/code-block-card";
import { PageCta } from "@/components/page-cta";

export const metadata: Metadata = {
  title: "Docs - ChatInfer",
  description:
    "Learn how to integrate ChatInfer APIs and build AI chat applications.",
  alternates: {
    canonical: "/docs",
  },
  openGraph: {
    title: "Documentation | ChatInfer",
    description:
      "Learn how to integrate ChatInfer APIs and build AI chat applications.",
    url: "https://chatinfer.com/docs",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Documentation | ChatInfer",
    description:
      "Learn how to integrate ChatInfer APIs and build AI chat applications.",
  },
};

export default function DocsPage() {
  return (
    <>
      <DocsHero />
      <DocsQuickStart />

      {/* API Example */}
      <section id="api-example" className="bg-slate-50 py-20 sm:py-24 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Example
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Chat completions example
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              ChatInfer is designed around a familiar request pattern for
              developer-friendly integration.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold text-slate-700">
                Request
              </p>
              <CodeBlockCard
                label="POST /v1/chat/completions"
                code={`{
  "model": "chatinfer-auto",
  "messages": [
    {
      "role": "user",
      "content": "Explain vector search in simple terms."
    }
  ]
}`}
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-slate-700">
                Response
              </p>
              <CodeBlockCard
                label="200 OK"
                code={`{
  "id": "chatcmpl_demo",
  "object": "chat.completion",
  "model": "chatinfer-auto",
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": "Vector search finds information by comparing meaning, not just keywords."
      }
    }
  ]
}`}
              />
            </div>
          </div>
        </div>
      </section>

      <DocsSectionsGrid />

      {/* Status Notice */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8 text-center shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">
              Documentation is in early access
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              The ChatInfer API is currently available to selected early access
              users. Early access users will receive integration guidance, API
              examples, and onboarding support as features become available.
            </p>
            <div className="mt-6">
              <Link
                href="/contact?intent=access"
                className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
              >
                Request API Access
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageCta
        title="Need access to the API?"
        description="Join the waitlist and tell us what you're building. We'll prioritize early users based on use case, scale, and integration needs."
        primaryCta={{ label: "Join Waitlist", href: "/contact?intent=access" }}
        secondaryCta={{ label: "Book a Demo", href: "/contact?intent=demo" }}
        variant="dark"
      />
    </>
  );
}
