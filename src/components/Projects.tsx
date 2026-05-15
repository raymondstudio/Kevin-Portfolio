type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  caseStudyUrl?: string;
};

const projects: Project[] = [
  {
    id: "caskayd-content-creator-platform",
    title: "Caskayd",
    category: "System Architecture",
    year: "2024.Q1",
    description:
      "A platform that streamlines influencer marketing by connecting brands with content creators through an end-to-end workflow.",
    tags: ["Figma", "React Native", "React", "Node.js"],
    image: "/assets/project-caskayd.png",
    liveUrl: "https://caskayd.com/",
    caseStudyUrl: "#Caskayd"
  },
  {
    id: "navigation-app",
    title: "Campus Navigation App",
    category: "System Architecture",
    year: "2024.Q1",
    description:
      "Built a fully functional and responsive Navigation App that helps university students locate and go any where on Campus.",
    tags: ["Figma", "React Native", "React"],
    image: "/assets/project-navigation-app.png",
    liveUrl: "https://www.figma.com/design/dQZFScJ5lBZTVgK3ANeAqx/NavApp?node-id=0-1&p=f",
    caseStudyUrl: "#navigation-app"
  },
  {
    id: "medisphere",
    title: "Medisphere",
    category: "Healthcare Platform",
    year: "2025.Q4",
    description:
      "Real-time symptoms diagnosis using powerful AI models to diagnose patient symptoms in seconds with over 90% accuracy.",
    tags: ["React", "Figma", "Python"],
    image: "/assets/project-medisphere.png",
    liveUrl: "https://www.figma.com/site/LWnjU8CqqlpGwSFXT9G27v/BridgeUpProto?node-id=28-843&t=7649uLsGktYuKdnq-1",
    caseStudyUrl: "#medisphere"
  },
  {
    id: "pulse-guard",
    title: "Pulse Guard",
    category: "Data Analytics",
    year: "2026.Q4",
    description:
      "An Electricity power maintenance and mangement application, made to observe and optimize tasks.",
    tags: ["React", "Figma", "Python"],
    image: "/assets/project-power-pulse.png",
    liveUrl: "https://www.figma.com/design/g0L9X5bGsc2l9Kh7DMyAo7/Pulse-Guard?node-id=0-1&t=FEinOIdAaAWwjSm9-1",
    caseStudyUrl: "#pulse-guard"
  }
];

export default function Projects() {
  return (
    <section className="bg-charcoal" id="projects">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
        <div className="mb-12">
          <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">Projects</p>
          <h2 className="mt-3 font-serifDisplay text-4xl md:text-6xl">Selected Projects</h2>
          <p className="mt-4 max-w-2xl font-technical text-sm leading-relaxed text-ink/75 md:text-base">
            A unified presentation of functional projects I have built and designed over time.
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
                className="absolute right-0 top-0 h-full w-full object-cover object-right-top opacity-100 md:w-1/2"
                src={project.image}
              />

              <div className="relative flex min-h-[25rem] flex-col justify-end gap-8 p-6 md:min-h-[32rem] md:flex-row md:items-end md:justify-between md:p-10">
                <div className="max-w-3xl md:w-1/2 z-10 bg-black/65 md:bg-transparent p-6 md:p-0 rounded-lg md:rounded-none">
                  <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">
                    {String(index + 1).padStart(2, "0")} / {project.category} / {project.year}
                  </p>
                  <h3 className="mt-3 font-serifDisplay text-3xl md:text-5xl text-white">{project.title}</h3>
                  <p className="mt-4 font-technical text-sm leading-relaxed text-white/85 md:text-base">
                    {project.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        className="rounded-full border border-gold/40 bg-white/10 px-3 py-1 font-technical text-[11px] uppercase tracking-[0.15em] text-white/90"
                        key={tag}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 md:min-w-52">
                  {project.caseStudyUrl ? (
                    <a
                      href={project.caseStudyUrl}
                      className="rounded px-4 py-3 text-left font-technical text-xs uppercase tracking-[0.16em] text-black bg-gold shadow-sm transition hover:brightness-95 z-20"
                      aria-label={`View case study for ${project.title}`}
                    >
                      View Case Study
                    </a>
                  ) : (
                    <button className="rounded px-4 py-3 text-left font-technical text-xs uppercase tracking-[0.16em] text-black bg-gold shadow-sm" disabled>
                      View Case Study
                    </button>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded border border-white/30 bg-white/10 px-4 py-3 text-left font-technical text-xs uppercase tracking-[0.16em] text-white transition hover:bg-white/20 hover:translate-y-[-2px] hover:scale-[1.01] z-20"
                      aria-label={`Open live version of ${project.title}`}
                    >
                      Live Sequence
                    </a>
                  ) : (
                    <button className="rounded border border-white/30 px-4 py-3 text-left font-technical text-xs uppercase tracking-[0.16em] text-ink/85 transition hover:bg-white/5" disabled>
                      Live Sequence
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
