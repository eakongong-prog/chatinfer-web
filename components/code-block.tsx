"use client";

import { useState } from "react";

type CodeBlockProps = {
  code: string;
};

export function CodeBlock({ code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silently fail if clipboard access is denied
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <span className="text-xs font-medium text-slate-400">REST API</span>
        <button
          onClick={handleCopy}
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {/* Code area */}
      <div className="overflow-x-auto p-5">
        <pre>
          <code className="text-sm leading-7 text-slate-100">{code}</code>
        </pre>
      </div>
    </div>
  );
}
