type Project = {
  id: string;
  title: string;
  role: string;
  period: string;
  description: string;
  outcome: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  label?: string;
};

const projects: Project[] = [
  {
    id: "smart-energy-iot-data-aggregator",
    title: "Smart Energy IoT Data Aggregator",
    role: "Systems Automation Engineer",
    period: "Apr 2026",
    description:
      "I designed a decoupled, three-tier asynchronous automation system in n8n to replace manual monitoring and ingest high-velocity hardware telemetry into structured workflows.",
    outcome:
      "I built sanitization, anomaly detection, and reporting workflows that route alerts through Twilio, WhatsApp, email, and monthly business intelligence summaries.",
    tags: ["n8n", "PostgreSQL", "Docker", "Twilio", "WhatsApp", "SQL"],
    image: "/assets/project-power-pulse.png",
    label: "Architecture-first automation"
  },
  {
    id: "automated-client-onboarding-ai-intake",
    title: "Automated Client Onboarding & AI Intake System",
    role: "Workflow Automation Engineer",
    period: "Feb 2026",
    description:
      "I architected a decoupled lead ingestion pipeline in n8n that separated webhook capture from scheduled delivery to avoid notification bottlenecks during traffic spikes.",
    outcome:
      "I integrated Google Gemini, Google Sheets, and custom JavaScript branching to score urgency, track state changes, and deliver consolidated HTML digests through Gmail.",
    tags: ["n8n", "Google Gemini", "Google Sheets", "Webhooks", "JavaScript", "Gmail"],
    image: "/assets/project-caskayd.png",
    label: "AI-assisted intake"
  },
  {
    id: "personal-crm-synthesis-engine",
    title: "AI-Powered Personal CRM & Synthesis Engine",
    role: "Workflow Automation Engineer",
    period: "Feb 2026",
    description:
      "I built a proactive intelligence layer that queries dormant relationship records and converts unstructured historical notes into actionable follow-up recommendations.",
    outcome:
      "I used schedule triggers, PostgreSQL, and compressed AI JSON outputs to route synthesized insights into a formatted SMTP daily digest without duplicate triggers.",
    tags: ["n8n", "PostgreSQL", "LLM Prompts", "SMTP", "JSON", "State Management"],
    image: "/assets/project-medisphere.png",
    label: "Decision support automation"
  },
  {
    id: "campus-design-a-thon",
    title: "Winner, Campus Design-a-thon",
    role: "Lead UI/UX Designer",
    period: "Nov 2025",
    description:
      "I led the design strategy for a smart energy management system that connected occupancy sensors with a mission-control style dashboard for facility managers.",
    outcome:
      "I led the team to a 1st place win by demonstrating a clear loop between physical hardware state, software response, and a highly functional operational interface.",
    tags: ["Figma", "Information Architecture", "Prototyping", "Systems Thinking"],
    image: "/assets/project-navigation-app.png",
    label: "Award-winning product design"
  }
];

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
                <div className="z-10 max-w-3xl rounded-lg bg-black/65 p-6 md:w-1/2 md:rounded-none md:bg-transparent md:p-0">
                  <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">
                    {String(index + 1).padStart(2, "0")} / {project.role} / {project.period}
                  </p>
                  <h3 className="mt-3 font-serifDisplay text-3xl text-white md:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 inline-flex rounded-full border border-gold/40 bg-white/10 px-3 py-1 font-technical text-[11px] uppercase tracking-[0.15em] text-white/90">
                    {project.label}
                  </p>
                  <p className="mt-4 font-technical text-sm leading-relaxed text-white/85 md:text-base">
                    {project.description}
                  </p>
                  <p className="mt-4 font-technical text-sm leading-relaxed text-white/75 md:text-base">
                    {project.outcome}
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
