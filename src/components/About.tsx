import { GraduationCap, Trophy } from "@phosphor-icons/react";
import ProjectCover from "./ProjectCover";

const skillGroups = [
  {
    title: "Software Engineering & Automation",
    items: ["Python (OOP)", "TypeScript", "n8n Orchestration", "Webhooks & APIs", "PostgreSQL", "Docker", "Git", "Async Systems"]
  },
  {
    title: "AI & Logic Architecture",
    items: ["Gemini API", "LLM Prompt Engineering", "Decoupled Pipelines", "State Management", "JSON Compression", "Anomaly Detection", "Automated Routing"]
  },
  {
    title: "Product Design & Operational UX",
    items: ["Figma Systems", "Auto-layout & Variables", "Prototyping", "Information Architecture", "Command UIs", "Visual Hierarchy", "User Journeys"]
  }
];

const highlights = [
  "Cloud and solutions architecture — resilient automation infrastructure that scales.",
  "Asynchronous data pipelines and decoupled state systems with n8n, PostgreSQL, and Docker.",
  "Award-winning UI/UX practice that turns complex backends into clear operational interfaces."
];

export default function About() {
  return (
    <section id="about" className="relative border-b hairline bg-void py-24 md:py-36">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        {/* Narrative intro */}
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <h2 className="font-serifDisplay text-4xl font-medium leading-[1.05] tracking-tight text-bone sm:text-5xl md:text-6xl text-balance">
              Engineering with <span className="italic text-gold">architecture</span> in mind.
            </h2>

            <p className="mt-8 max-w-xl font-technical text-sm leading-relaxed text-ink/85 md:text-base">
              I am a Systems and Automations Engineer based in Lagos, focused on
              cloud-aligned architectures, resilient workflow automation, and
              product thinking. I bridge heavy backend logic and elegant visual
              execution to deliver systems that are technically bulletproof and
              effortless to operate.
            </p>

            <ul className="mt-10 divide-y hairline border-y hairline">
              {highlights.map((item) => (
                <li key={item} className="flex gap-5 py-5">
                  <span className="font-serifDisplay text-lg italic text-gold shrink-0">—</span>
                  <p className="font-technical text-sm leading-relaxed text-ink/80">{item}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Portrait, editorial frame */}
          <figure className="relative">
            <div className="relative overflow-hidden border hairline">
              <img
                alt="Adongo Kelvin at work"
                src="/assets/building_systems_at_night.png"
                className="aspect-[4/5] w-full object-cover object-[center_15%] grayscale-[0.2] contrast-[1.05]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
            </div>
            <figcaption className="mt-4 flex items-center justify-between font-technical text-[10px] uppercase tracking-[0.2em] text-muted">
              <span>Lagos, Nigeria</span>
              <span className="text-gold">Active</span>
            </figcaption>
          </figure>
        </div>

        {/* Capability matrix */}
        <div className="mt-24 md:mt-32">
          <div className="flex items-end justify-between border-b hairline pb-6">
            <h3 className="font-serifDisplay text-3xl font-medium tracking-tight text-bone sm:text-4xl">
              The Architecture Stack
            </h3>
            <span className="hidden font-technical text-[11px] uppercase tracking-[0.2em] text-muted sm:block">
              Three disciplines
            </span>
          </div>

          <div className="grid gap-px border hairline bg-[rgba(230,220,200,0.12)] md:grid-cols-3">
            {skillGroups.map((group) => (
              <article key={group.title} className="bg-void p-7 md:p-8">
                <h4 className="font-serifDisplay text-xl font-medium leading-snug text-bone">
                  {group.title}
                </h4>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border hairline px-3 py-1.5 font-technical text-[10px] uppercase tracking-[0.12em] text-ink/75 transition-colors hover:border-gold/50 hover:text-gold"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Education + Award */}
        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <article className="panel flex flex-col justify-between p-8 md:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-technical text-[11px] uppercase tracking-[0.2em] text-gold">
                  <GraduationCap size={16} />
                  Academic Foundation
                </span>
                <span className="font-technical text-[10px] uppercase tracking-[0.16em] text-muted">
                  2028 Expected
                </span>
              </div>
              <h3 className="mt-6 font-serifDisplay text-2xl font-medium leading-snug text-bone md:text-3xl">
                B.Eng, Software Engineering
              </h3>
              <p className="mt-2 font-technical text-xs uppercase tracking-[0.14em] text-gold">
                Pan-Atlantic University // Lagos
              </p>
              <p className="mt-6 border-t hairline pt-6 font-technical text-sm leading-relaxed text-ink/75">
                Currently 200 Level. Coursework in Software Systems Analysis &amp;
                Design, Relational Databases, Advanced Data Structures &amp;
                Algorithms, Operating Systems, Computer Architecture, and Cloud
                Systems Development.
              </p>
            </div>
            <p className="mt-8 font-technical text-[11px] uppercase tracking-[0.18em] text-muted">
              Active Engineering Student
            </p>
          </article>

          <article className="panel relative flex flex-col justify-between overflow-hidden border-gold/30 p-8 md:p-10 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-technical text-[11px] uppercase tracking-[0.2em] text-gold">
                  <Trophy size={16} />
                  Award-Winning Product Design
                </span>
                <span className="border border-gold/40 px-3 py-1 font-technical text-[10px] uppercase tracking-[0.14em] text-gold">
                  1st Place // Nov 2025
                </span>
              </div>
              <h3 className="mt-6 font-serifDisplay text-2xl font-medium leading-tight text-bone md:text-3xl">
                Systems in Motion: Campus Design-a-thon
              </h3>
              <p className="mt-4 font-technical text-sm leading-relaxed text-ink/80">
                Led the UI/UX and architectural strategy for a Smart Energy
                Management System — an operational command surface translating
                occupancy-sensor signals into real-time grid efficiency controls.
              </p>
            </div>
            <div className="mt-8">
              <ProjectCover
                src="/assets/winner_designathon.png"
                alt="Winner Campus Design-a-thon smart energy command center project cover artwork"
                title="Winner, Campus Design-a-thon"
                compact
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
