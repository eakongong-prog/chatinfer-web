import { CheckCircle2 } from "lucide-react";
import { CodeBlock } from "@/components/code-block";

const code = `curl https://api.chatinfer.com/v1/chat/completions \\
  -H "Authorization: Bearer $CHATINFER_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "chatinfer-auto",
    "messages": [
      {
        "role": "user",
        "content": "Explain vector search in simple terms."
      }
    ]
  }'`;

const highlights = [
  {
    title: "Unified chat completions API",
    description:
      "Send requests through a familiar OpenAI-compatible interface.",
  },
  {
    title: "Smart routing by default",
    description:
      "Automatically route requests based on latency, quality, and cost.",
  },
  {
    title: "Built for production teams",
    description:
      "Track usage, errors, spend, and performance from day one.",
  },
];

export function ApiExampleSection() {
  return (
    <section className="bg-slate-950 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: Copy */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-400">
            Developer-first
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One endpoint. Multiple models. Production-ready inference.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Use ChatInfer as a unified gateway for chat completions, model
            routing, observability, and reliable AI application delivery.
          </p>

          {/* Highlights */}
          <ul className="mt-8 space-y-5">
            {highlights.map((item) => (
              <li key={item.title} className="flex gap-4">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-cyan-400" />
                <div>
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Code block */}
        <div>
          <CodeBlock code={code} />
        </div>
      </div>
    </section>
  );
}
