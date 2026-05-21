export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-charcoal" id="home">
      <div className="absolute inset-0">
        <img
          alt="Portrait of Adongo Kelvin"
          className="h-full w-full object-cover object-[50%_32%] opacity-[0.72] md:ml-auto md:w-[56%] md:object-[82%_20%] md:opacity-95"
          src="/assets/adongo-kelvin.png"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/65 to-charcoal/25 md:from-charcoal md:via-charcoal/78 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-charcoal/30" />
      </div>

      <div className="relative mx-auto flex min-h-[90vh] w-full max-w-6xl flex-col justify-center px-5 py-16 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="font-technical text-xs uppercase tracking-[0.3em] text-gold">Kelvin Adongo Oryiman</p>
            <h1 className="mt-4 font-serifDisplay text-5xl leading-[1.05] md:text-7xl">
              Cloud-ready systems,
              <br />
              <span className="text-[#D4AF37]">designed with intent.</span>
            </h1>
            <p className="mt-8 max-w-2xl border-l border-white/20 pl-5 font-technical text-base leading-relaxed text-ink/85 md:text-lg">
              I am an architecture-minded Software Engineering undergraduate in Lagos. I design and build robust automation systems, asynchronous data pipelines, and intuitive interfaces that turn complex operations into usable business tools.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-xs uppercase tracking-[0.18em] text-ink/75">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">Cloud &amp; Solutions Architecture</span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">n8n + PostgreSQL + Docker</span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">Award-winning UI/UX</span>
            </div>
          </div>

          <div className="flex gap-3 md:flex-col">
            <a
              href="/docs/Adongo-KelvinCV.docx"
              download="Adongo-KelvinCV.docx"
              className="rounded border border-gold/70 px-5 py-5 font-technical text-xs uppercase tracking-[0.18em] text-gold transition hover:bg-gold/10"
            >
              Download CV
            </a>
            <a
              href="#contact"
              className="rounded border border-white/30 px-7 py-5 font-technical text-xs uppercase tracking-[0.18em] text-ink/85 transition hover:bg-white/5"
            >
              Contact Me
            </a>
          </div>
        </div>

        <article className="mt-10 flex max-w-2xl flex-col gap-4 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-sm md:mt-12 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gold/80 via-gold to-yellow-300 shadow-[0_6px_24px_rgba(242,202,80,0.18)] flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-black">
                <path d="M12 2v6" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6 12h12" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="font-technical text-[10px] uppercase tracking-[0.18em] text-muted">Focus</p>
              <p className="mt-1 font-technical text-lg text-ink">Cloud, automation, and product interfaces</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-technical text-[10px] uppercase tracking-[0.18em] text-muted">Location</p>
            <p className="mt-1 font-technical text-lg text-gold">Lagos, Nigeria</p>
          </div>
        </article>
      </div>
    </section>
  );
}
