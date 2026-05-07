export function ProductMockup() {
  return (
    <div className="relative">
      {/* Background glow */}
      <div className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-blue-100 via-cyan-50 to-indigo-100 blur-2xl" />

      {/* Mockup card */}
      <div className="relative rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl">
        {/* Browser top bar */}
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-400" />
            <div className="h-3 w-3 rounded-full bg-yellow-400" />
            <div className="h-3 w-3 rounded-full bg-green-400" />
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Live
          </div>
        </div>

        {/* API Request Card */}
        <div className="mb-3 rounded-xl border border-slate-200 bg-slate-950 p-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Inference Request
          </div>
          <div className="space-y-1.5 font-mono text-sm">
            <div className="text-blue-400">POST /v1/chat/completions</div>
            <div className="flex items-center gap-2 text-slate-400">
              <span>model:</span>
              <span className="text-slate-200">chatinfer-auto</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">status:</span>
              <span className="inline-flex rounded-full bg-blue-500/20 px-2 py-0.5 text-xs font-medium text-blue-400">
                routed
              </span>
            </div>
            <div className="flex gap-4 pt-1">
              <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5">
                <div className="text-xs text-slate-500">latency</div>
                <div className="text-sm font-semibold text-green-400">
                  328ms
                </div>
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5">
                <div className="text-xs text-slate-500">cost</div>
                <div className="text-sm font-semibold text-emerald-400">
                  -42%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Preview Card */}
        <div className="mb-3 rounded-xl border border-slate-200 bg-white p-4">
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Chat Preview
          </div>
          <div className="space-y-3">
            {/* User message */}
            <div className="flex justify-end">
              <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-blue-50 px-4 py-2.5 text-sm text-slate-800">
                How do I connect my knowledge base?
              </div>
            </div>
            {/* AI message */}
            <div className="flex justify-start">
              <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-2.5 text-sm text-slate-700">
                Upload your docs, connect your data source, and deploy a secure
                assistant in minutes.
              </div>
            </div>
          </div>
        </div>

        {/* Routing Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
            <div className="text-lg font-bold text-slate-900">328ms</div>
            <div className="text-xs text-slate-500">Avg latency</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
            <div className="text-lg font-bold text-slate-900">99.9%</div>
            <div className="text-xs text-slate-500">Uptime</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
            <div className="text-lg font-bold text-slate-900">42%</div>
            <div className="text-xs text-slate-500">Cost saved</div>
          </div>
        </div>
      </div>
    </div>
  );
}
