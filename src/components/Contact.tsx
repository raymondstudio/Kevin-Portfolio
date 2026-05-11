const channels = [
  { label: "Email", value: "adongo.kelvin@portfolio.dev" },
  { label: "Location", value: "Lagos, Nigeria" },
  { label: "Availability", value: "Open to systems consulting" }
];

export default function Contact() {
  return (
    <section className="bg-charcoal" id="contact">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/[0.03] p-6 backdrop-blur-xl md:p-10">
          <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">Contact</p>
          <h2 className="mt-4 font-serifDisplay text-4xl md:text-6xl">Initiate Inquiry</h2>
          <p className="mt-5 max-w-2xl font-technical text-base leading-relaxed text-ink/80">
            Reach out for automation architecture, platform modernization, and performance-focused
            systems design engagements.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {channels.map((channel) => (
              <article
                key={channel.label}
                className="rounded-2xl border border-white/15 bg-black/30 p-5"
              >
                <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted">
                  {channel.label}
                </p>
                <p className="mt-3 font-technical text-base text-ink">{channel.value}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button className="rounded border border-gold/80 px-5 py-3 font-technical text-xs uppercase tracking-[0.16em] text-gold transition hover:bg-gold/10">
              Send Message
            </button>
            <button className="rounded border border-white/30 px-5 py-3 font-technical text-xs uppercase tracking-[0.16em] text-ink/85 transition hover:bg-white/5">
              Download CV
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
