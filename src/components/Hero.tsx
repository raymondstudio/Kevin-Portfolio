export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-charcoal" id="home">
      <div className="absolute inset-0">
        <img
          alt="Portrait of Adongo Kelvin"
          className="h-full w-full object-cover object-[35%_18%] opacity-[0.72] md:ml-auto md:w-[56%] md:object-[82%_20%] md:opacity-95"
          src="/assets/adongo-kelvin.png"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/65 to-charcoal/25 md:from-charcoal md:via-charcoal/78 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-charcoal/30" />
      </div>

      <div className="relative mx-auto flex min-h-[90vh] w-full max-w-6xl flex-col justify-center px-5 py-16 md:px-8">
        <span className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-technical text-xs uppercase tracking-[0.2em] text-gold shadow-glow">
          <span className="h-2 w-2 rounded-full bg-gold" />
          Systems Live
        </span>

        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h1 className="font-serifDisplay text-5xl leading-[1.05] md:text-7xl">
              Adongo
              <br />
              <span className="text-[#D4AF37]">Kelvin</span>
            </h1>
            <p className="mt-8 max-w-2xl border-l border-white/20 pl-5 font-technical text-base leading-relaxed text-ink/85 md:text-lg">
              Designing scalable automation architectures and resilient digital infrastructure
              as a Systems and Automation Engineer.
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

        <article className="mt-12 grid max-w-xl grid-cols-2 gap-4 rounded-3xl border border-white/20 bg-black/35 px-5 py-5 backdrop-blur-xl md:mt-14">
          <div>
            <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted">
              System Status
            </p>
            <p className="mt-2 font-technical text-3xl text-ink">Nominal</p>
          </div>
          <div className="text-right">
            <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted">Uptime</p>
            <p className="mt-2 font-technical text-3xl text-gold">99.99%</p>
          </div>
        </article>
      </div>
    </section>
  );
}
