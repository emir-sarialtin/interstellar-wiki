// Title block at the top of each section page
// children: an optional animated background (used by the planet pages)
// tall: adds space at the bottom when the background has its own controls
function PageHeader({ planet, title, description, children, tall = false }) {
  return (
    <section className="relative overflow-hidden border-b border-line/60">
      {children}
      <div className={`relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 ${tall ? "pb-32 sm:pb-40" : ""}`}>
        <p className="text-sm font-medium tracking-[0.3em] text-accent uppercase">{planet}</p>
        <h1 className="mt-2 text-4xl font-medium sm:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-[65ch] text-lg text-muted">{description}</p>}
      </div>
    </section>
  );
}

export default PageHeader;
