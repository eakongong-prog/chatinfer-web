import type { Metadata } from "next";
import { SimplePageHero } from "@/components/simple-page-hero";

export const metadata: Metadata = {
  title: "Terms of Service - ChatInfer",
  description: "ChatInfer terms of service.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service | ChatInfer",
    description: "ChatInfer terms of service.",
    url: "https://chatinfer.com/terms",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | ChatInfer",
    description: "ChatInfer terms of service.",
  },
};

export default function TermsPage() {
  return (
    <>
      <SimplePageHero
        title="Terms of Service"
        description="ChatInfer is currently in early access."
      />

      <section className="bg-slate-50 pb-20 sm:pb-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm leading-7 text-slate-600">
              These terms of service are being prepared. ChatInfer is currently
              in early access. Full terms will be published before general
              availability.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
