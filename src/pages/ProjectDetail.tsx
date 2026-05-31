import { ArrowLeft } from "@phosphor-icons/react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getProjectBySlug } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <Navigate replace to="/" />;
  }

  return (
    <main className="bg-charcoal pb-24 text-ink md:pb-0">
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-technical text-[11px] uppercase tracking-[0.18em] text-ink/80 transition hover:border-gold/50 hover:text-gold"
            to="/"
          >
            <ArrowLeft size={16} />
            Back to projects
          </Link>

          <div className="mt-8 grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:items-end">
            <div>
              <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">{project.label}</p>
              <h1 className="mt-4 font-serifDisplay text-4xl leading-[1.02] md:text-6xl">{project.title}</h1>
              <p className="mt-4 max-w-2xl font-technical text-base leading-relaxed text-ink/80 md:text-lg">
                {project.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.14em] text-ink/75">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">{project.role}</span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">{project.period}</span>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/15 bg-black/25 shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
              <div className="relative aspect-[4/3] md:aspect-[16/10]">
                <img
                  alt={project.title}
                  className="h-full w-full object-cover object-top"
                  src={project.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-12 md:grid-cols-[1.1fr_0.9fr] md:px-8">
        <article className="rounded-3xl border border-white/15 bg-white/[0.03] p-6 md:p-8">
          <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">Challenge</p>
          <p className="mt-4 font-technical text-base leading-relaxed text-ink/80">{project.challenge}</p>

          <p className="mt-8 font-technical text-xs uppercase tracking-[0.2em] text-gold">Approach</p>
          <p className="mt-4 font-technical text-base leading-relaxed text-ink/80">{project.approach}</p>

          <p className="mt-8 font-technical text-xs uppercase tracking-[0.2em] text-gold">Impact</p>
          <p className="mt-4 font-technical text-base leading-relaxed text-ink/80">{project.impact}</p>
        </article>

        <article className="rounded-3xl border border-white/15 bg-black/25 p-6 md:p-8">
          <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">Stack</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-technical text-[11px] uppercase tracking-[0.14em] text-ink/80">
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-6">
            {project.sections.map((section) => (
              <div key={section.title}>
                <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">{section.title}</p>
                <p className="mt-3 font-technical text-sm leading-relaxed text-ink/80">{section.body}</p>
                {section.bullets ? (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="font-technical text-sm leading-relaxed text-ink/75">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="rounded-3xl border border-white/15 bg-white/[0.03] p-6 md:p-8">
          <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">Project Tags</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-gold/40 bg-black/20 px-3 py-1 font-technical text-[11px] uppercase tracking-[0.14em] text-ink/80">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}