export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <section className="border-b-2 border-soot-900 bg-sun-300">
      <div className="mx-auto max-w-7xl px-4 py-12 text-center md:px-8 md:py-16">
        {eyebrow && <div className="eyebrow mb-4 -rotate-2 inline-block">{eyebrow}</div>}
        <h1 className="section-title">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-soot-700">{subtitle}</p>}
        {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}
