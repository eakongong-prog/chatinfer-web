import type { Metadata } from "next";
import { SimplePageHero } from "@/components/simple-page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy - ChatInfer",
  description: "ChatInfer privacy policy.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | ChatInfer",
    description: "ChatInfer privacy policy.",
    url: "https://chatinfer.com/privacy",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | ChatInfer",
    description: "ChatInfer privacy policy.",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <SimplePageHero
        title="Privacy Policy"
        description="ChatInfer is currently in early access."
      />

      <section className="bg-slate-50 pb-20 sm:pb-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm leading-7 text-slate-600">
              This privacy policy is being prepared. ChatInfer is currently in
              early access. We are committed to protecting your data and will
              provide a full privacy policy before general availability.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
