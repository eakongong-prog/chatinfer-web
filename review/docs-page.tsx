import type { Metadata } from "next";
import Link from "next/link";
import { SimplePageHero } from "@/components/simple-page-hero";

export const metadata: Metadata = {
  title: "Documentation - ChatInfer",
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

const steps = [
  "Create an API key",
  "Install an SDK or use REST API",
  "Send your first chat completion request",
  "Monitor usage in the dashboard",
];

export default function DocsPage() {
  return (
    <>
      <SimplePageHero
        eyebrow="Documentation"
        title="ChatInfer Documentation"
        description="Everything you need to integrate ChatInfer into your AI applications."
      />

      <section className="bg-slate-50 pb-20 sm:pb-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">Quick Start</h2>
            <ol className="mt-6 space-y-4">
              {steps.map((step, index) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-sm leading-6 text-slate-600">
                    {step}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-5">
              <p className="text-sm leading-6 text-slate-600">
                Documentation is currently being prepared for early access users.
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
              >
                Join Waitlist
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
