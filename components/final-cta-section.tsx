import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="bg-white px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-16 text-center shadow-2xl sm:px-12">
          {/* Background decorations */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-cyan-500/10 to-transparent" />
          <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl" />

          {/* Content */}
          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-300">
              Early access
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Start building reliable AI chat applications today
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Join the ChatInfer waitlist and be among the first teams to build
              with unified inference APIs, chatbot deployment, and
              knowledge-based assistants.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact?intent=waitlist"
                className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-colors hover:bg-slate-100"
              >
                Join Waitlist
              </Link>
              <Link
                href="/contact?intent=demo"
                className="rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Book a Demo
              </Link>
            </div>

            {/* Docs link */}
            <Link
              href="/docs"
              className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
            >
              View Docs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
