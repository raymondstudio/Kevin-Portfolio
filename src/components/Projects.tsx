import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";
import { projects } from "../data/projects";
import ProjectCover from "./ProjectCover";

export default function Projects() {
  return (
    <section id="projects" className="relative bg-void py-24 md:py-36">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16 flex flex-col gap-6 border-b hairline pb-8 md:flex-row md:items-end md:justify-between md:mb-20">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 rule-gold" />
              <p className="font-technical text-[11px] uppercase tracking-[0.3em] text-gold">
                Core Architecture &amp; Engineering
              </p>
            </div>
            <h2 className="font-serifDisplay text-5xl font-medium tracking-tight text-bone sm:text-6xl md:text-7xl">
              Selected <span className="italic text-gold">Work</span>
            </h2>
          </div>
          <p className="max-w-sm font-technical text-sm leading-relaxed text-ink/70">
            Production systems, decoupled asynchronous pipelines, and operational
            interfaces built for resilience, throughput, and clarity under load.
          </p>
        </div>

        {/* Editorial project index */}
        <div className="divide-y hairline border-t hairline">
          {projects.map((project, index) => (
            <article key={project.id} id={project.id} className="group py-14 md:py-16">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                {/* Left: metadata + narrative */}
                <div className="flex flex-col lg:col-span-6">
                  <div className="flex items-baseline gap-5">
                    <span className="font-serifDisplay text-2xl italic text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-technical text-[10px] uppercase tracking-[0.18em] text-muted">
                      <span>{project.role}</span>
                      <span className="text-gold/50">/</span>
                      <span>{project.period}</span>
                    </div>
                  </div>

                  <h3 className="mt-5 font-serifDisplay text-3xl font-medium leading-tight text-bone transition-colors duration-300 group-hover:text-gold md:text-4xl text-balance">
                    {project.title}
                  </h3>

                  <p className="mt-5 max-w-lg font-technical text-sm leading-relaxed text-ink/80">
                    {project.description}
                  </p>

                  <p className="mt-5 max-w-lg border-l border-gold/40 pl-4 font-technical text-xs leading-relaxed text-ink/65">
                    <span className="text-gold">Outcome — </span>
                    {project.outcome}
                  </p>

                  <div className="mt-8 flex flex-1 flex-col justify-end gap-6">
                    <ul className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border hairline px-3 py-1 font-technical text-[10px] uppercase tracking-[0.12em] text-ink/70"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/projects/${project.slug}`}
                      className="link-underline inline-flex w-fit items-center gap-2 font-technical text-[11px] font-bold uppercase tracking-[0.2em] text-gold hover:text-gold-light"
                    >
                      <span>Inspect Project.</span>
                      <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>

                {/* Right: supplied project cover */}
                <div className="lg:col-span-6">
                  <ProjectCover
                    src={project.image}
                    alt={`${project.title} project cover artwork`}
                    title={project.title}
                    compact
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
