import type { Metadata } from "next";
import { HeroSection } from "@/components/hero-section";
import { TrustBar } from "@/components/trust-bar";
import { FeaturesSection } from "@/components/features-section";
import { UseCasesSection } from "@/components/use-cases-section";
import { ApiExampleSection } from "@/components/api-example-section";
import { PricingPreviewSection } from "@/components/pricing-preview-section";
import { FaqSection } from "@/components/faq-section";
import { FinalCtaSection } from "@/components/final-cta-section";

export const metadata: Metadata = {
  title: "ChatInfer — AI Inference and Chatbot Platform",
  description:
    "ChatInfer helps teams build, deploy, and scale AI chat applications with fast, reliable AI inference APIs, chatbot tools, and knowledge base assistants.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ChatInfer — AI Inference and Chatbot Platform",
    description:
      "ChatInfer helps teams build, deploy, and scale AI chat applications with fast, reliable AI inference APIs, chatbot tools, and knowledge base assistants.",
    url: "https://chatinfer.com",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ChatInfer — AI Inference and Chatbot Platform",
    description:
      "ChatInfer helps teams build, deploy, and scale AI chat applications with fast, reliable AI inference APIs, chatbot tools, and knowledge base assistants.",
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <FeaturesSection />
      <UseCasesSection />
      <ApiExampleSection />
      <PricingPreviewSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
