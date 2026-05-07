import Link from "next/link";
import { ProductMockup } from "@/components/product-mockup";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
        {/* Left: Copy */}
        <div>
          {/* Eyebrow */}
          <div className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
            AI Inference & Chatbot Platform
          </div>

          {/* Headline */}
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Build AI Chat Apps with{" "}
            <span className="text-blue-600">Reliable Inference</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            ChatInfer provides unified AI inference APIs, chatbot deployment,
            and knowledge-based assistants for developers and modern teams.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact?intent=access"
              className="rounded-lg bg-slate-900 px-8 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
            >
              Get Started
            </Link>
            <Link
              href="/docs"
              className="rounded-lg border border-slate-300 bg-white px-8 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
            >
              View Docs
            </Link>
          </div>

          {/* Auxiliary text */}
          <p className="mt-4 text-sm text-slate-500">
            No credit card required. Join the early access waitlist.
          </p>
        </div>

        {/* Right: Product Mockup */}
        <div className="hidden lg:block">
          <ProductMockup />
        </div>
      </div>

      {/* Mobile mockup (below copy on small screens) */}
      <div className="px-6 pb-20 lg:hidden">
        <ProductMockup />
      </div>
    </section>
  );
}
