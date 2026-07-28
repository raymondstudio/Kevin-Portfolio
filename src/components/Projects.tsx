import { Link } from "react-router-dom";
import { ArrowUpRight, Cpu, Sparkle, Trophy } from "@phosphor-icons/react";
import { projects } from "../data/projects";
import ProjectBanner from "./ProjectBanner";

export default function Projects() {
  return (
    <section className="bg-void py-24 md:py-32 relative overflow-hidden" id="projects">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto w-full max-w-7xl px-6 md:px-12 relative z-10">
        <div className="mb-16 md:mb-20">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
            <p className="font-technical text-xs uppercase tracking-[0.25em] text-gold">
              CORE ARCHITECTURE &amp; ENGINEERING
            </p>
          </div>
          <h2 className="font-serifDisplay text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white">
            Selected Work.
          </h2>
          <p className="mt-5 max-w-2xl font-technical text-base leading-relaxed text-ink/80">
            Production systems, decoupled asynchronous pipelines, and operational UI architectures built for resilience, throughput, and clarity under load.
          </p>
        </div>

        <div className="grid gap-12 md:gap-16">
          {projects.map((project, index) => (
            <article
              key={project.id}
              id={project.id}
              className="group glass-card glass-card-hover rounded-3xl overflow-hidden transition-all duration-500 relative"
            >
              {/* Subtle top border illumination */}
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="grid lg:grid-cols-[1.05fr_0.95fr] items-stretch">
                {/* Left: Interactive Architecture Banner */}
                <div className="order-1 lg:order-2 p-4 sm:p-6 md:p-8 bg-black/40 flex flex-col justify-center border-b lg:border-b-0 lg:border-l border-white/10">
                  <ProjectBanner slug={project.slug} title={project.title} compact={true} />
                </div>

                {/* Right: Engineering Specifications & Impact */}
                <div className="order-2 lg:order-1 flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="font-technical text-xs uppercase tracking-[0.2em] text-gold font-semibold">
                        {String(index + 1).padStart(2, "0")} // {project.role}
                      </span>
                      <span className="font-technical text-xs uppercase tracking-[0.15em] text-muted bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                        {project.period}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-serifDisplay text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight group-hover:text-gold transition-colors duration-300">
                        {project.title}
                      </h3>
                      
                      <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 font-technical text-[11px] uppercase tracking-[0.15em] text-gold font-semibold">
                        {index === 0 ? <Cpu size={14} /> : index === 1 ? <Sparkle size={14} /> : <Trophy size={14} />}
                        <span>{project.label}</span>
                      </div>
                    </div>

                    <div className="space-y-3 border-l-2 border-gold/30 pl-4 py-1">
                      <p className="font-technical text-sm sm:text-base leading-relaxed text-ink/90">
                        {project.description}
                      </p>
                      <p className="font-technical text-xs sm:text-sm leading-relaxed text-cyber-cyan/90 font-mono bg-cyber-cyan/5 p-3 rounded-lg border border-cyber-cyan/20">
                        <span className="text-white font-semibold uppercase tracking-wider">// OUTCOME:</span> {project.outcome}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6 pt-4 border-t border-white/10">
                    <div>
                      <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted mb-2.5">
                        TECHNICAL STACK &amp; PROTOCOLS
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 font-technical text-[11px] uppercase tracking-[0.14em] text-ink/80 hover:border-gold/50 hover:text-gold transition-colors"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-end">
                      <Link
                        className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-6 py-3 font-technical text-xs uppercase tracking-[0.2em] text-gold font-bold transition-all duration-300 hover:bg-gold hover:text-black hover:shadow-glow group/btn"
                        to={`/projects/${project.slug}`}
                      >
                        <span>Inspect Architecture</span>
                        <ArrowUpRight size={16} className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}