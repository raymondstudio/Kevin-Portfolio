import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="bg-charcoal" id="projects">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
        <div className="mb-12">
          <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">Projects</p>
          <h2 className="mt-3 font-serifDisplay text-4xl md:text-6xl">Selected Work</h2>
          <p className="mt-4 max-w-2xl font-technical text-sm leading-relaxed text-ink/75 md:text-base">
            The strongest evidence of my work, ordered to show architecture depth first and design execution as a supporting advantage.
          </p>
        </div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <article
              key={project.id}
              id={project.id}
              className="overflow-hidden rounded-3xl border border-white/15 bg-black/20 shadow-[0_20px_60px_rgba(0,0,0,0.24)]"
            >
              <div className="grid md:grid-cols-[0.98fr_1.02fr] md:items-stretch">
                <div className="order-1 md:order-2">
                  <div className="relative aspect-[4/3] md:min-h-[28rem] md:h-full">
                    <img
                      alt={project.title}
                      className="h-full w-full object-cover object-top md:object-center"
                      src={project.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/18 to-transparent md:bg-gradient-to-l md:from-transparent md:via-transparent md:to-charcoal/25" />
                  </div>
                </div>

                <div className="order-2 flex flex-col justify-between gap-6 p-5 md:order-1 md:p-8 lg:p-10">
                  <div className="space-y-5">
                    <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">
                      {String(index + 1).padStart(2, "0")} / {project.role} / {project.period}
                    </p>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                      <h3 className="max-w-xl font-serifDisplay text-3xl leading-tight text-white md:text-5xl">
                        {project.title}
                      </h3>
                      <Link
                        className="inline-flex items-center self-start whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-3 py-2 font-technical text-[10px] uppercase tracking-[0.18em] text-ink/80 transition hover:border-gold/50 hover:text-gold"
                        to={`/projects/${project.slug}`}
                      >
                        dive deeper
                      </Link>
                    </div>

                    <p className="inline-flex rounded-full border border-gold/40 bg-white/10 px-3 py-1 font-technical text-[11px] uppercase tracking-[0.15em] text-white/90">
                      {project.label}
                    </p>

                    <p className="max-w-2xl font-technical text-sm leading-relaxed text-white/85 md:text-base">
                      {project.description}
                    </p>
                    <p className="max-w-2xl font-technical text-sm leading-relaxed text-white/75 md:text-base">
                      {project.outcome}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-gold/40 bg-white/10 px-3 py-1 font-technical text-[11px] uppercase tracking-[0.15em] text-white/90"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}