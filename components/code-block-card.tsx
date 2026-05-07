type CodeBlockCardProps = {
  label?: string;
  code: string;
  language?: string;
};

export function CodeBlockCard({
  label,
  code,
  language = "bash",
}: CodeBlockCardProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950 shadow-lg">
      {label && (
        <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
          </div>
          <span className="ml-2 text-xs text-slate-500">{label}</span>
        </div>
      )}
      <div className="overflow-x-auto p-4">
        <pre className="text-sm leading-6">
          <code className="text-green-400">{code}</code>
        </pre>
      </div>
    </div>
  );
}
