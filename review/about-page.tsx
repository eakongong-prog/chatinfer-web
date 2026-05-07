import type { Metadata } from "next";
import { SimplePageHero } from "@/components/simple-page-hero";

export const metadata: Metadata = {
  title: "About - ChatInfer",
  description: "Learn more about ChatInfer and our mission.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | ChatInfer",
    description: "Learn more about ChatInfer and our mission.",
    url: "https://chatinfer.com/about",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "About | ChatInfer",
    description: "Learn more about ChatInfer and our mission.",
  },
};

export default function AboutPage() {
  return (
    <>
      <SimplePageHero
        title="About ChatInfer"
        description="ChatInfer is building an AI inference and chatbot platform for developers and modern teams."
      />

      <section className="bg-slate-50 pb-20 sm:pb-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm leading-7 text-slate-600">
              ChatInfer provides unified AI inference APIs, chatbot deployment,
              and knowledge-based assistants for developers and modern teams.
              Our platform is designed to help teams ship AI applications faster
              without compromising on reliability, security, or cost efficiency.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              We are currently in early access and actively working with
              builders, startups, and businesses to shape the future of AI
              application development.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
