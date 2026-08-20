import { ArrowLeft, CheckCircle, Cpu, ShieldCheck } from "@phosphor-icons/react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getProjectBySlug } from "../data/projects";
import ProjectCover from "../components/ProjectCover";
import ProjectGallery from "../components/ProjectGallery";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <Navigate replace to="/" />;
  }

  return (
    <main className="relative min-h-screen bg-void pb-24 text-ink">
      <div className="grain-overlay" aria-hidden="true" />

      {/* Sticky breadcrumb */}
      <section className="sticky top-0 z-20 border-b hairline bg-void/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
          <Link
            to="/#projects"
            className="link-underline inline-flex items-center gap-2 font-technical text-[11px] uppercase tracking-[0.18em] text-ink/80 hover:text-gold"
          >
            <ArrowLeft size={15} />
            <span>Back to Work</span>
          </Link>
          <span className="hidden font-technical text-[10px] uppercase tracking-[0.2em] text-muted sm:block">
            System Specification
          </span>
        </div>
      </section>

      {/* Hero */}
      <section className="relative z-10 border-b hairline">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1fr_1.1fr] md:items-center md:px-12 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 border border-gold/40 px-3 py-1 font-technical text-[10px] uppercase tracking-[0.18em] text-gold">
              <Cpu size={13} />
              {project.label}
            </span>
            <h1 className="mt-6 font-serifDisplay text-4xl font-medium leading-tight text-bone sm:text-5xl lg:text-6xl text-balance">
              {project.title}
            </h1>
            <p className="mt-6 max-w-xl border-l border-gold/40 pl-5 font-technical text-sm leading-relaxed text-ink/85 md:text-base">
              {project.summary}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-px border hairline bg-[rgba(230,220,200,0.12)] sm:grid-cols-3">
              <div className="bg-void px-5 py-4">
                <span className="block font-technical text-[10px] uppercase tracking-[0.16em] text-muted">Role</span>
                <span className="mt-1 block font-technical text-xs text-bone">{project.role}</span>
              </div>
              <div className="bg-void px-5 py-4">
                <span className="block font-technical text-[10px] uppercase tracking-[0.16em] text-muted">Period</span>
                <span className="mt-1 block font-technical text-xs text-gold">{project.period}</span>
              </div>
              <div className="bg-void px-5 py-4">
                <span className="block font-technical text-[10px] uppercase tracking-[0.16em] text-muted">Status</span>
                <span className="mt-1 block font-technical text-xs text-bone">Production Verified</span>
              </div>
            </div>
          </div>

          <div className="w-full">
            <ProjectCover
              src={project.image}
              alt={`${project.title} project cover artwork`}
              title={project.title}
            />
          </div>
        </div>
      </section>

      {/* Deep dive */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-10">
            <article className="panel space-y-8 p-7 md:p-10">
              <div>
                <p className="mb-3 font-technical text-[11px] uppercase tracking-[0.2em] text-gold">The Operational Challenge</p>
                <p className="font-technical text-sm leading-relaxed text-ink/90 md:text-base">{project.challenge}</p>
              </div>
              <div className="border-t hairline pt-8">
                <p className="mb-3 font-technical text-[11px] uppercase tracking-[0.2em] text-gold">System Architecture Approach</p>
                <p className="font-technical text-sm leading-relaxed text-ink/90 md:text-base">{project.approach}</p>
              </div>
              <div className="border-t hairline pt-8">
                <p className="mb-3 font-technical text-[11px] uppercase tracking-[0.2em] text-gold">Measurable Impact</p>
                <p className="border-l border-gold/50 pl-5 font-serifDisplay text-lg font-medium leading-snug text-bone md:text-xl">
                  {project.impact}
                </p>
              </div>
            </article>

            <div className="space-y-6">
              {project.sections.map((section) => (
                <article key={section.title} className="panel p-7 md:p-8">
                  <h3 className="border-b hairline pb-4 font-serifDisplay text-2xl font-medium text-bone">
                    {section.title}
                  </h3>
                  <p className="mt-5 font-technical text-sm leading-relaxed text-ink/80">{section.body}</p>
                  {section.bullets ? (
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 border hairline p-4">
                          <CheckCircle size={16} className="mt-0.5 shrink-0 text-gold" />
                          <span className="font-technical text-xs leading-relaxed text-ink/85">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <article className="panel sticky top-24 p-7 md:p-8">
              <p className="flex items-center gap-2 border-b hairline pb-4 font-technical text-[11px] uppercase tracking-[0.2em] text-gold">
                <Cpu size={16} />
                Deployed Stack &amp; Protocols
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="border hairline px-3 py-1.5 font-technical text-[10px] uppercase tracking-[0.12em] text-ink/85 transition-colors hover:border-gold/60 hover:text-gold"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 border-t hairline pt-6">
                <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted">System Tags</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-technical text-[11px] uppercase tracking-[0.14em] text-gold">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-start gap-3 border-t hairline pt-6">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <p className="font-technical text-xs font-semibold uppercase tracking-wider text-bone">Architecture Verified</p>
                  <p className="mt-1 font-technical text-[11px] text-ink/60">Decoupled, debuggable, resilient under load.</p>
                </div>
              </div>

              <Link
                to="/#contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-gold px-6 py-4 font-technical text-[11px] font-bold uppercase tracking-[0.2em] text-void transition-colors hover:bg-gold-light"
              >
                Discuss Similar Systems
              </Link>
            </article>
          </div>
        </div>
      </section>

      <div className="relative z-10">
        <ProjectGallery
          title={project.title}
          intro={project.gallery.intro}
          media={project.gallery.media}
        />
      </div>
    </main>
  );
}
