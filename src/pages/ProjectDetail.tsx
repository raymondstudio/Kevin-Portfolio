import { ArrowLeft, CheckCircle, Cpu, ShieldCheck } from "@phosphor-icons/react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getProjectBySlug } from "../data/projects";
import ProjectBanner from "../components/ProjectBanner";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <Navigate replace to="/" />;
  }

  return (
    <main className="bg-void min-h-screen pb-28 text-ink md:pb-16 relative overflow-hidden">
      {/* Ambient lighting */}
      <div className="absolute top-0 right-10 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-cyber-cyan/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Top Header & Breadcrumb */}
      <section className="border-b border-white/10 relative z-10 bg-charcoal/50 backdrop-blur-xl sticky top-0">
        <div className="mx-auto max-w-7xl px-6 py-5 md:px-12 flex items-center justify-between">
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-technical text-xs uppercase tracking-[0.18em] text-ink/80 transition hover:border-gold/50 hover:text-gold hover:bg-gold/5"
            to="/#projects"
          >
            <ArrowLeft size={16} />
            <span>Back to Architecture Index</span>
          </Link>
          
          <div className="hidden sm:flex items-center gap-3">
            <span className="flex h-2 w-2 rounded-full bg-cyber-emerald animate-pulse" />
            <span className="font-technical text-xs uppercase tracking-[0.2em] text-muted">
              SYSTEM SPECIFICATION // ACTIVE
            </span>
          </div>
        </div>
      </section>

      {/* Hero Showcase Section */}
      <section className="border-b border-white/10 relative z-10">
        <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 font-technical text-xs uppercase tracking-[0.2em] text-gold font-bold">
                <Cpu size={14} />
                <span>{project.label}</span>
              </div>

              <h1 className="font-serifDisplay text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
                {project.title}
              </h1>

              <p className="max-w-2xl font-technical text-base sm:text-lg leading-relaxed text-ink/85 border-l-2 border-gold/40 pl-5">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3">
                  <span className="font-technical text-[10px] text-muted uppercase tracking-widest block">ROLE</span>
                  <span className="font-technical text-sm text-white font-semibold mt-0.5 block">{project.role}</span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3">
                  <span className="font-technical text-[10px] text-muted uppercase tracking-widest block">PERIOD</span>
                  <span className="font-technical text-sm text-gold font-semibold mt-0.5 block">{project.period}</span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3">
                  <span className="font-technical text-[10px] text-muted uppercase tracking-widest block">STATUS</span>
                  <span className="font-technical text-sm text-cyber-emerald font-semibold mt-0.5 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-cyber-emerald animate-pulse" />
                    Production Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Architecture Schematic Showcase */}
            <div className="w-full">
              <ProjectBanner slug={project.slug} title={project.title} compact={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Deep Dive Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left Column: Challenge, Approach, Impact */}
          <div className="space-y-8">
            <article className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 border border-white/10 space-y-8">
              <div>
                <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-[0.2em] text-gold font-bold mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  <span>01 // THE OPERATIONAL CHALLENGE</span>
                </div>
                <p className="font-technical text-base sm:text-lg leading-relaxed text-ink/90">
                  {project.challenge}
                </p>
              </div>

              <div className="border-t border-white/10 pt-8">
                <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-[0.2em] text-cyber-cyan font-bold mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyber-cyan" />
                  <span>02 // SYSTEM ARCHITECTURE APPROACH</span>
                </div>
                <p className="font-technical text-base sm:text-lg leading-relaxed text-ink/90">
                  {project.approach}
                </p>
              </div>

              <div className="border-t border-white/10 pt-8">
                <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-[0.2em] text-cyber-emerald font-bold mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyber-emerald" />
                  <span>03 // BUSINESS MEASURABLE IMPACT</span>
                </div>
                <div className="bg-cyber-emerald/5 border border-cyber-emerald/20 p-5 rounded-2xl">
                  <p className="font-technical text-base sm:text-lg leading-relaxed text-white font-semibold">
                    {project.impact}
                  </p>
                </div>
              </div>
            </article>

            {/* Deep Technical Sections */}
            <div className="grid gap-6">
              {project.sections.map((section, idx) => (
                <article key={section.title} className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10">
                  <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
                    <h3 className="font-serifDisplay text-2xl font-bold text-white">
                      {section.title}
                    </h3>
                    <span className="font-technical text-xs text-gold uppercase tracking-wider bg-gold/10 border border-gold/30 px-3 py-1 rounded-full">
                      MOD 0{idx + 1}
                    </span>
                  </div>
                  <p className="font-technical text-base leading-relaxed text-ink/80 mb-6">
                    {section.body}
                  </p>
                  {section.bullets ? (
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 bg-black/40 p-3.5 rounded-xl border border-white/5">
                          <CheckCircle size={18} className="text-cyber-emerald shrink-0 mt-0.5" />
                          <span className="font-technical text-xs leading-relaxed text-ink/90">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Stack & Metadata */}
          <div className="space-y-8">
            <article className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 sticky top-24">
              <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-[0.2em] text-gold font-bold mb-6 border-b border-white/10 pb-4">
                <Cpu size={18} />
                <span>DEPLOYED STACK &amp; PROTOCOLS</span>
              </div>

              <div className="flex flex-wrap gap-2.5 mb-8">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 font-technical text-xs uppercase tracking-[0.14em] text-white hover:border-gold/60 hover:bg-gold/10 hover:text-gold transition-all duration-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-white/10">
                <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted">
                  SYSTEM TAGS
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-gold/30 bg-black/50 px-3 py-1 font-technical text-[11px] uppercase tracking-[0.15em] text-gold"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
                <div className="flex items-center gap-3 bg-black/50 p-4 rounded-2xl border border-white/10">
                  <div className="h-10 w-10 rounded-full bg-cyber-emerald/10 border border-cyber-emerald/30 flex items-center justify-center shrink-0">
                    <ShieldCheck size={20} className="text-cyber-emerald" />
                  </div>
                  <div>
                    <p className="font-technical text-xs font-semibold text-white uppercase tracking-wider">
                      Architecture Verified
                    </p>
                    <p className="font-technical text-[11px] text-ink/60">
                      Decoupled, debuggable, resilient under load.
                    </p>
                  </div>
                </div>

                <Link
                  to="/#contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-gold bg-gold px-6 py-4 font-technical text-xs uppercase tracking-[0.2em] text-black font-bold transition-all duration-300 hover:bg-gold-light hover:shadow-glow"
                >
                  <span>Discuss Similar Systems</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}