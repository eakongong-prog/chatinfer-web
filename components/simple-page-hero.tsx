type SimplePageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function SimplePageHero({
  eyebrow,
  title,
  description,
}: SimplePageHeroProps) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>
      </div>
    </section>
  );
}
