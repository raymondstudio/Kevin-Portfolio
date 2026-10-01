import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getProjectBySlug, projects } from "../data/projects";
import "./project-detail.css";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;
  if (!project) return <Navigate replace to="/" />;
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <main id="case-main" className="case-page" key={project.slug}>
      <div className="case-wrap">
        <div className="case-breadcrumb">
          <Link to="/#projects" className="case-text-link"><ArrowLeft size={18} /> Selected work</Link>
          <span>Case study {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
        </div>
        <header className="case-hero">
          <p className="case-category">{project.label}</p>
          <h1>{project.title}</h1>
          <div className="case-hero-bottom">
            <a className="case-read-link" href="#case-story" aria-label="Read the case study"><ArrowDown size={28} /></a>
            <p className="case-summary">{project.summary}</p>
          </div>
        </header>
        <dl className="case-meta">
          <div><dt>My role</dt><dd>{project.role}</dd></div>
          <div><dt>Completed</dt><dd>{project.period}</dd></div>
          <div><dt>Focus</dt><dd>{project.tags.slice(0, 3).join(" / ")}</dd></div>
        </dl>
        <div id="case-story" className="case-story">
          <section className="case-chapter" aria-labelledby="case-challenge">
            <h2 id="case-challenge">The challenge</h2>
            <div><p className="case-lead">{project.challenge}</p><p>{project.description}</p></div>
          </section>
          <section className="case-chapter" aria-labelledby="case-approach">
            <h2 id="case-approach">The approach</h2>
            <div><p className="case-lead">{project.approach}</p><p>{project.outcome}</p></div>
          </section>
          <section className="case-impact" aria-labelledby="case-impact-title">
            <h2 id="case-impact-title">What changed.</h2>
            <p>{project.impact}</p>
            <ArrowUpRight className="case-impact-arrow" size={72} weight="light" aria-hidden="true" />
          </section>
          <div className="case-details">
            {project.sections.map((section) => (
              <section className="case-detail" key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}><ArrowUpRight size={16} aria-hidden="true" />{bullet}</li>)}</ul>}
              </section>
            ))}
          </div>
          <section className="case-stack" aria-labelledby="case-stack-title">
            <h2 id="case-stack-title">Tools behind the work</h2>
            <ul>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className="case-gallery" aria-labelledby="case-gallery-title">
            <div className="case-gallery-heading">
              <h2 id="case-gallery-title">Project gallery</h2>
              <p>{project.gallery.intro}</p>
            </div>
            <div className="case-gallery-grid">
              {project.gallery.media.map((item) => (
                <figure className="case-gallery-item" key={item.src}>
                  {item.type === "image" ? (
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                    />
                  ) : (
                    <video controls preload="metadata" poster={item.poster} aria-label={item.alt}>
                      <source src={item.src} />
                    </video>
                  )}
                  <figcaption>
                    <span>{item.title}</span>
                    <p>{item.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>
        <nav className="case-project-nav" aria-label="Browse case studies">
          <Link className="case-next-project" to={`/projects/${next.slug}`}>
            <span className="case-next-caption">Next project</span>
            <span className="case-next-name">{next.title}</span>
            <ArrowUpRight size={76} weight="light" aria-hidden="true" />
          </Link>
          <div className="case-nav-bottom">
            <Link className="case-text-link case-previous" to={`/projects/${previous.slug}`}><ArrowLeft size={18} /><span>Previous: {previous.title}</span></Link>
            <Link className="case-text-link" to="/#projects">All projects<ArrowRight size={18} /></Link>
          </div>
        </nav>
        <footer className="case-footer">
          <p>Have something in mind?</p>
          <a className="case-text-link" href="mailto:oryiman.adongo@pau.edu.ng">Let's talk<ArrowUpRight size={20} /></a>
        </footer>
      </div>
    </main>
  );
}
