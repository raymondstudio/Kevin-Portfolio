type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  image: string;
};

const projects: Project[] = [
  {
    id: "nexus-core-engine",
    title: "Nexus Core Engine",
    category: "System Architecture",
    year: "2024.Q1",
    description:
      "Distributed event-streaming platform for high-throughput financial telemetry with sub-millisecond processing latency.",
    tags: ["Kubernetes", "Go", "Kafka"],
    image: "/assets/project-nexus.png"
  },
  {
    id: "aether-analytics",
    title: "Aether Analytics",
    category: "Data Pipeline",
    year: "2023.Q4",
    description:
      "Real-time visualization stack for multi-terabyte datasets with custom rendering for complex network topology insights.",
    tags: ["React", "WebGL", "Python"],
    image: "/assets/project-aether.png"
  }
];

export default function Projects() {
  return (
    <section className="bg-charcoal" id="projects">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
        <div className="mb-12">
          <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">Projects</p>
          <h2 className="mt-3 font-serifDisplay text-4xl md:text-6xl">Selected Systems</h2>
          <p className="mt-4 max-w-2xl font-technical text-sm leading-relaxed text-ink/75 md:text-base">
            A unified desktop and mobile project presentation using responsive section cards and
            image overlays inspired by the source exports.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <article
              className="relative overflow-hidden rounded border border-white/15 bg-black/20"
              id={project.id}
              key={project.id}
            >
              <img
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover opacity-35"
                src={project.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 to-black/40" />

              <div className="relative flex min-h-[25rem] flex-col justify-end gap-8 p-6 md:min-h-[32rem] md:flex-row md:items-end md:justify-between md:p-10">
                <div className="max-w-3xl">
                  <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">
                    {String(index + 1).padStart(2, "0")} / {project.category} / {project.year}
                  </p>
                  <h3 className="mt-3 font-serifDisplay text-3xl md:text-5xl">{project.title}</h3>
                  <p className="mt-4 font-technical text-sm leading-relaxed text-ink/80 md:text-base">
                    {project.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        className="rounded-full border border-gold/40 bg-black/35 px-3 py-1 font-technical text-[11px] uppercase tracking-[0.15em] text-ink/85"
                        key={tag}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 md:min-w-52">
                  <button className="rounded border border-gold/70 px-4 py-3 text-left font-technical text-xs uppercase tracking-[0.16em] text-gold transition hover:bg-gold/10">
                    View Case Study
                  </button>
                  <button className="rounded border border-white/30 px-4 py-3 text-left font-technical text-xs uppercase tracking-[0.16em] text-ink/85 transition hover:bg-white/5">
                    Live Sequence
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
