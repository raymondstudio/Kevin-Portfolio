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
  "I focus on Cloud and Solutions Architecture, building resilient automation systems.",
  "I build robust, asynchronous data pipelines and decoupled state systems with n8n, PostgreSQL, and Docker.",
  "I use award-winning UI/UX practice to translate complex infrastructure into clear product experiences."
];

export default function About() {
  return (
    <section className="border-b border-white/10 bg-charcoal/95" id="about">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 py-20 md:px-8">
        <div className="grid gap-8 md:grid-cols-[1.02fr_0.98fr] md:items-center">
          <div>
            <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">About</p>
            <h2 className="mt-4 font-serifDisplay text-4xl md:text-6xl">Engineering with architecture in mind</h2>
            <p className="mt-6 max-w-xl font-technical text-base leading-relaxed text-ink/80">
              I am a Systems and Automations Engineer in Lagos focused on cloud-aligned systems, resilient automation, and product thinking. I combine backend logic, workflow automation, and visual design to build systems that are both technically sound and easy to use.
            </p>
            <div className="mt-8 space-y-3 border-l border-white/15 pl-5">
              {highlights.map((item) => (
                <p key={item} className="font-technical text-sm leading-relaxed text-ink/75">
                  {item}
                </p>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-black/20 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
            <img
              alt="Kelvin Adongo Oryiman"
              className="aspect-[4/5] h-full w-full object-cover object-[50%_28%] md:aspect-[5/6] md:min-h-[26rem] md:object-center"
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
              <h3 className="mt-3 font-serifDisplay text-3xl">Systems in motion</h3>
              <p className="mt-4 max-w-md font-technical text-sm leading-relaxed text-ink/75">
                Winner, Campus Design-a-thon | Smart Energy Management System | Lead UI/UX Designer
                Pan-Atlantic University | Nov 2025
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/30 shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
                <div className="relative aspect-[4/5] md:aspect-[5/6]">
                  <img
                    alt="Design a thon showcase"
                    className="h-full w-full object-cover object-[50%_30%] transition duration-700 ease-out hover:scale-[1.03] hover:brightness-110 md:object-center"
                    src="/assets/design-a-thon.png"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-technical text-[10px] uppercase tracking-[0.22em] text-gold/90">
                      Design A Thon
                    </p>
                    <p className="mt-2 max-w-xs font-serifDisplay text-xl leading-tight text-ink">
                     Won 1st place with this Design-a-thon project.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
