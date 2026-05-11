const principles = [
  {
    title: "Design for Failure",
    text: "Resilient systems are built with the assumption that components degrade. Redundancy is strategic insurance, not overhead."
  },
  {
    title: "Complexity Hidden",
    text: "Advanced engineering should expose simple interfaces while architecture absorbs cognitive load behind the scenes."
  },
  {
    title: "Continuous Refinement",
    text: "Architecture is a living system that improves through profiling, observability, and iterative optimization cycles."
  }
];

const timeline = [
  {
    title: "Principal Architect",
    period: "2021 — Present",
    description:
      "Directing infrastructure strategy and zero-trust programs while driving distributed, fault-tolerant platform modernization."
  },
  {
    title: "Senior Systems Engineer",
    period: "2018 — 2021",
    description:
      "Delivered automated scaling pipelines that reduced downtime and migrated legacy monoliths to containerized environments."
  },
  {
    title: "Infrastructure Specialist",
    period: "2015 — 2018",
    description:
      "Built foundations in server provisioning, topology optimization, and disaster recovery governance."
  }
];

export default function About() {
  return (
    <section className="border-b border-white/10 bg-charcoal/95" id="about">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 py-20 md:px-8">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">About</p>
            <h2 className="mt-4 font-serifDisplay text-4xl md:text-6xl">
              Systems &amp; Automation Engineer
            </h2>
            <p className="mt-6 max-w-xl font-technical text-base leading-relaxed text-ink/80">
              I build automation systems that reduce operational friction, strengthen platform
              reliability, and scale with business growth. My work blends architecture discipline,
              clear documentation, and practical engineering execution.
            </p>
          </div>
          <div className="overflow-hidden rounded border border-white/15">
            <img
              alt="Architectural rendering"
              className="h-72 w-full object-cover md:h-80"
              src="/assets/about-visual.png"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {principles.map((item) => (
            <article
              key={item.title}
              className="rounded border border-white/15 bg-white/[0.03] p-6 backdrop-blur-sm"
            >
              <h3 className="font-serifDisplay text-2xl">{item.title}</h3>
              <p className="mt-4 font-technical text-sm leading-relaxed text-ink/80">{item.text}</p>
            </article>
          ))}
        </div>

        <div>
          <h3 className="font-serifDisplay text-3xl">Professional Journey</h3>
          <div className="mt-8 space-y-8 border-l border-white/20 pl-6 md:pl-10">
            {timeline.map((item) => (
              <article key={item.title} className="relative">
                <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border border-gold bg-charcoal md:-left-[43px]" />
                <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">
                  {item.period}
                </p>
                <h4 className="mt-2 font-serifDisplay text-2xl">{item.title}</h4>
                <p className="mt-2 max-w-3xl font-technical text-sm leading-relaxed text-ink/75">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
