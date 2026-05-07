import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact - ChatInfer",
  description: "Join the ChatInfer waitlist or book a demo.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | ChatInfer",
    description: "Join the ChatInfer waitlist or book a demo.",
    url: "https://chatinfer.com/contact",
    siteName: "ChatInfer",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | ChatInfer",
    description: "Join the ChatInfer waitlist or book a demo.",
  },
};

const fitItems = [
  "Building an AI chatbot for customers or internal teams",
  "Looking for a unified LLM inference API",
  "Planning a knowledge base assistant",
  "Exploring model routing, observability, or cost optimization",
];

const intentConfig: Record<
  string,
  { eyebrow: string; title: string; description: string }
> = {
  waitlist: {
    eyebrow: "Early access",
    title: "Get early access to ChatInfer",
    description:
      "Join the waitlist for ChatInfer and tell us about your AI application, chatbot, or inference workflow. We'll use your input to prioritize early access and onboarding.",
  },
  access: {
    eyebrow: "Request access",
    title: "Request early access to ChatInfer",
    description:
      "Tell us about your team and use case. We'll review your request and get back to you with onboarding details.",
  },
  demo: {
    eyebrow: "Book a demo",
    title: "See ChatInfer in action",
    description:
      "Schedule a demo to see how ChatInfer can help your team build AI chat applications with reliable inference.",
  },
  sales: {
    eyebrow: "Contact sales",
    title: "Talk to our team",
    description:
      "Tell us about your organization's needs and we'll connect you with the right team members.",
  },
};

const defaultIntent = intentConfig.waitlist;

type Props = {
  searchParams: Promise<{ intent?: string }>;
};

export default async function ContactPage({ searchParams }: Props) {
  const { intent } = await searchParams;
  const config = intent ? intentConfig[intent] || defaultIntent : defaultIntent;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        {/* Left: Copy */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            {config.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {config.title}
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            {config.description}
          </p>

          {/* Fit list */}
          <div className="mt-10">
            <h2 className="text-sm font-semibold text-slate-950">
              ChatInfer is a good fit if you are:
            </h2>
            <ul className="mt-4 space-y-3">
              {fitItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-blue-600" />
                  <span className="text-sm leading-6 text-slate-600">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Info card */}
          <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <h3 className="text-sm font-semibold text-slate-950">
              What happens next?
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              After you submit the form, we'll review your use case and
              contact selected early users with onboarding details.
            </p>
          </div>
        </div>

        {/* Right: Form */}
        <div>
          <ContactForm intent={intent || "waitlist"} />
        </div>
      </div>
    </section>
  );
}
