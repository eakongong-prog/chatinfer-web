import Link from "next/link";
import { CodeBlockCard } from "@/components/code-block-card";

export function DocsHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 py-20 sm:py-28">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: Text */}
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Documentation
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Build with the ChatInfer API
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Explore the developer concepts, API patterns, and integration flow
              for building AI chat applications with reliable inference.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact?intent=access"
                className="inline-flex items-center justify-center rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-cyan-400"
              >
                Request API Access
              </Link>
              <a
                href="#api-example"
                className="inline-flex items-center justify-center rounded-lg border border-slate-600 bg-slate-800/50 px-6 py-3 text-sm font-semibold text-slate-200 shadow-sm transition-colors hover:bg-slate-700/50"
              >
                View API Example
              </a>
            </div>
          </div>

          {/* Right: Code block */}
          <div className="hidden lg:block">
            <CodeBlockCard
              label="request.sh"
              code={`curl https://api.chatinfer.com/v1/chat/completions \\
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
  }'`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
