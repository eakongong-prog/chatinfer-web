type Message = {
  role: "user" | "assistant";
  content: string;
  sources?: string[];
};

type ChatMockupProps = {
  messages: Message[];
};

export function ChatMockup({ messages }: ChatMockupProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-500 text-xs font-bold text-white">
          C
        </div>
        <span className="text-sm font-semibold text-slate-900">
          ChatInfer Assistant
        </span>
        <span className="ml-auto flex h-2 w-2 rounded-full bg-green-500" />
      </div>

      {/* Messages */}
      <div className="space-y-4 p-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                msg.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-800"
              }`}
            >
              <p>{msg.content}</p>
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5 border-t border-slate-200 pt-2">
                  {msg.sources.map((source) => (
                    <span
                      key={source}
                      className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                    >
                      {source}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input bar */}
      <div className="border-t border-slate-100 px-4 py-3">
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2">
          <span className="text-sm text-slate-400">Ask a question...</span>
          <span className="ml-auto rounded-full bg-cyan-500 px-3 py-1 text-xs font-semibold text-white">
            Send
          </span>
        </div>
      </div>
    </div>
  );
}
