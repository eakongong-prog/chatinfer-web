import Link from "next/link";

type LegalSection = {
  id: string;
  title: string;
  content: string;
};

type LegalPageLayoutProps = {
  title: string;
  lastUpdated: string;
  sections: LegalSection[];
};

export function LegalPageLayout({
  title,
  lastUpdated,
  sections,
}: LegalPageLayoutProps) {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
          {/* Sidebar TOC */}
          <nav className="hidden lg:block">
            <div className="sticky top-24 space-y-1">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                On this page
              </p>
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                >
                  {section.title}
                </a>
              ))}
            </div>
          </nav>

          {/* Content */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <h1 className="text-2xl font-bold text-slate-950">{title}</h1>
            <p className="mt-2 text-sm text-slate-500">
              Last updated: {lastUpdated}
            </p>

            <div className="mt-8 space-y-8">
              {sections.map((section) => (
                <div key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="text-base font-semibold text-slate-950">
                    {section.title}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-slate-100 bg-slate-50 p-5">
              <p className="text-sm leading-6 text-slate-600">
                Have questions about this document?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-blue-700 underline hover:text-blue-800"
                >
                  Contact us
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
