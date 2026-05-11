const stats = [
  { label: "LATENCY AVG", value: "12.4ms" },
  { label: "UPTIME TARGET", value: "99.999%" },
  { label: "CURRENT NODE", value: "US-EAST-1" }
];

export default function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden border-b border-white/10 bg-charcoal"
      id="hero"
    >
      <div className="absolute inset-0">
        <img
          alt="Portrait of Adongo Kevin"
          className="h-full w-full object-cover object-[78%_center] opacity-30 md:ml-auto md:w-1/2 md:opacity-85"
          src="/assets/adongo-kelvin.png"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[90vh] w-full max-w-6xl flex-col justify-center px-5 py-16 md:px-8">
        <span className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-gold/25 bg-black/20 px-4 py-2 font-technical text-xs uppercase tracking-[0.2em] text-gold shadow-glow">
          <span className="h-2 w-2 rounded-full bg-gold" />
          Systems Live
        </span>

        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h1 className="font-serifDisplay text-5xl leading-[1.05] md:text-7xl">
              Adongo
              <br />
              <span className="text-[#D4AF37]">Kevin</span>
            </h1>
            <p className="mt-8 max-w-2xl border-l border-white/20 pl-5 font-technical text-base leading-relaxed text-ink/85 md:text-lg">
              Designing and deploying high-performance automation frameworks and
              scalable architectures for elite technical environments.
            </p>
          </div>

          <div className="flex gap-3 md:flex-col">
            <button className="rounded border border-gold/70 px-5 py-3 font-technical text-xs uppercase tracking-[0.18em] text-gold transition hover:bg-gold/10">
              Initiate Sequence
            </button>
            <button className="rounded border border-white/30 px-5 py-3 font-technical text-xs uppercase tracking-[0.18em] text-ink/85 transition hover:bg-white/5">
              View Schematics
            </button>
          </div>
        </div>

        <div className="mt-14 grid max-w-3xl grid-cols-2 gap-4 border-t border-white/20 pt-6 md:grid-cols-3">
          {stats.map((stat) => (
            <article key={stat.label}>
              <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted">
                {stat.label}
              </p>
              <p className="mt-1 font-technical text-sm tracking-[0.12em] text-ink">
                {stat.value}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
