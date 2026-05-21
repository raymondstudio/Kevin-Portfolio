const skillGroups = [
  {
    title: "Software Engineering & Automation",
    items: ["Python (OOP)", "JavaScript (OOP)", "n8n", "Webhooks", "API Integrations", "PostgreSQL", "Docker", "Git", "VS Code"]
  },
  {
    title: "AI & Logic Systems",
    items: ["Google Gemini", "LLM Prompt Engineering", "Asynchronous Pipelines", "State Management", "Data Array Compression", "JSON Parsing"]
  },
  {
    title: "Design & UX",
    items: ["Figma", "Auto-layout", "Variables", "Prototyping", "Information Architecture", "Visual Hierarchy", "A/B Testing", "User Journey Mapping"]
  }
];

const highlights = [
  "Architectural-minded software engineering undergraduate focused on Cloud and Solutions Architecture.",
  "Builds robust, asynchronous data pipelines and decoupled state systems with n8n, PostgreSQL, and Docker.",
  "Uses award-winning UI/UX experience to translate complex infrastructure into clear product experiences."
];

export default function About() {
  return (
    <section className="border-b border-white/10 bg-charcoal/95" id="about">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 py-20 md:px-8">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">About</p>
            <h2 className="mt-4 font-serifDisplay text-4xl md:text-6xl">Engineering with architecture in mind</h2>
            <p className="mt-6 max-w-xl font-technical text-base leading-relaxed text-ink/80">
              Kelvin is a Software Engineering undergraduate in Lagos focused on cloud-aligned systems, resilient automation, and product thinking. He combines backend logic, workflow automation, and visual design to build systems that are both technically sound and easy to use.
            </p>
            <div className="mt-8 space-y-3 border-l border-white/15 pl-5">
              {highlights.map((item) => (
                <p key={item} className="font-technical text-sm leading-relaxed text-ink/75">
                  {item}
                </p>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded border border-white/15">
            <img
              alt="Kelvin Adongo Oryiman"
              className="h-72 w-full object-cover md:h-80"
              src="/assets/about-visual.png"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded border border-white/15 bg-white/[0.03] p-6 backdrop-blur-sm"
            >
              <h3 className="font-serifDisplay text-2xl">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/15 bg-black/20 px-3 py-1 font-technical text-[11px] uppercase tracking-[0.14em] text-ink/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div>
          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-start">
            <article className="rounded-2xl border border-white/15 bg-black/25 p-6">
              <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">Education</p>
              <h3 className="mt-3 font-serifDisplay text-3xl">Bachelor of Engineering in Software Engineering</h3>
              <p className="mt-4 font-technical text-sm leading-relaxed text-ink/80">
                Pan-Atlantic University, Lagos, Nigeria. Expected graduation: 2028.
              </p>
              <p className="mt-4 font-technical text-sm leading-relaxed text-ink/75">
                Current status: 200 Level. Relevant coursework includes Software Analysis &amp; Design, Database Management, Data Structures &amp; Algorithms, Operating Systems, Computer Architecture, and Mobile &amp; Web Development.
              </p>
            </article>

            <article className="rounded-2xl border border-white/15 bg-white/[0.03] p-6">
              <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">Positioning</p>
              <h3 className="mt-3 font-serifDisplay text-3xl">Why this profile works</h3>
              <p className="mt-4 font-technical text-sm leading-relaxed text-ink/75">
                The portfolio should lead with systems architecture and automation, then use design work as proof that technical complexity can still land as clear, usable experiences.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
