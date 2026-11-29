import ParticleLayer from "./ParticleLayer";

// Title block at the top of each planet page.
// image:    a scene from the film used as the background (optional)
// zoom:     the image slowly comes closer (used for the wave on Miller)
// effect:   moving particles on top of the image (see ParticleLayer)
// children: anything extra on top of the background (for example the time counter)
function PageHeader({ planet, title, description, image, zoom = false, effect, children }) {
  return (
    <section className={`relative overflow-hidden border-b border-line/60 ${image ? "min-h-[70vh]" : ""}`}>
      {image && (
        <img
          src={image}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover ${zoom ? "approach" : "slow-drift"}`}
          aria-hidden="true"
        />
      )}
      {/* dark layers so the text is always readable */}
      {image && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-space/90 via-space/45 to-transparent"
          aria-hidden="true"
        />
      )}
      {image && (
        <div className="absolute inset-0 bg-gradient-to-t from-space via-transparent to-space/60" aria-hidden="true" />
      )}
      {effect && <ParticleLayer type={effect} />}
      {children}

      <div
        className={`relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 ${image ? "flex min-h-[70vh] flex-col justify-end pb-28 sm:pb-24" : ""}`}
      >
        <p className="text-sm font-medium tracking-[0.3em] text-accent uppercase">{planet}</p>
        <h1 className="mt-2 text-4xl font-medium sm:text-6xl">{title}</h1>
        {description && <p className="mt-4 max-w-[60ch] text-lg text-ink/80">{description}</p>}
      </div>
    </section>
  );
}

export default PageHeader;
