import { CheckCircle, Cpu, GraduationCap, Sparkle, Trophy } from "@phosphor-icons/react";
import ProjectBanner from "./ProjectBanner";

const skillGroups = [
  {
    title: "Software Engineering & Automation",
    icon: Cpu,
    color: "text-gold",
    borderColor: "hover:border-gold/50",
    items: ["Python (OOP)", "JavaScript (TypeScript)", "n8n Orchestration", "Webhooks & APIs", "PostgreSQL Storage", "Dockerized Services", "Git Control", "Asynchronous Systems"]
  },
  {
    title: "AI & Logic Architecture",
    icon: Sparkle,
    color: "text-cyber-cyan",
    borderColor: "hover:border-cyber-cyan/50",
    items: ["Google Gemini 1.5 Pro", "LLM Prompt Engineering", "Decoupled Pipelines", "State Management", "JSON Compression", "Anomaly Detection", "Automated Routing"]
  },
  {
    title: "Product Design & Operational UX",
    icon: Trophy,
    color: "text-cyber-emerald",
    borderColor: "hover:border-cyber-emerald/50",
    items: ["Figma Design Systems", "Auto-layout & Variables", "Rapid Prototyping", "Information Architecture", "Operational Command UIs", "Visual Hierarchy", "User Journey Mapping"]
  }
];

const highlights = [
  "Focusing on Cloud and Solutions Architecture, building resilient automation infrastructures that scale.",
  "Architecting asynchronous data pipelines and decoupled state systems with n8n, PostgreSQL, and Docker.",
  "Leveraging award-winning UI/UX practices to translate complex backend infrastructure into clear operational interfaces."
];

export default function About() {
  return (
    <section className="bg-void py-24 md:py-32 border-b border-white/10 relative overflow-hidden" id="about">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto w-full max-w-7xl px-6 md:px-12 relative z-10 space-y-24">
        {/* Top About Intro Grid */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
              <p className="font-technical text-xs uppercase tracking-[0.25em] text-gold">
                ENGINEERING PHILOSOPHY &amp; BACKGROUND
              </p>
            </div>

            <h2 className="font-serifDisplay text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
              Engineering with architecture in mind.
            </h2>

            <p className="font-technical text-base sm:text-lg leading-relaxed text-ink/85">
              I am a Systems and Automations Engineer based in Lagos, focused on cloud-aligned architectures, resilient workflow automation, and product thinking. I bridge the gap between heavy backend logic and elegant visual execution to deliver systems that are both technically bulletproof and effortless to operate.
            </p>

            <div className="space-y-3.5 pt-2 border-l-2 border-gold/40 pl-5">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-gold shrink-0 mt-1" />
                  <p className="font-technical text-sm sm:text-base leading-relaxed text-ink/90">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Box */}
          <div className="relative group">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-gold/30 via-cyber-cyan/20 to-gold/30 opacity-75 blur-lg group-hover:opacity-100 transition duration-700" />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-black/80 shadow-luxe">
              <img
                alt="Kelvin Adongo Oryiman - Systems & Automations Engineer"
                className="aspect-[4/5] w-full object-cover object-[center_15%] md:aspect-[16/14] md:object-[center_15%] group-hover:scale-105 transition-transform duration-700"
                src="/assets/about-visual.png"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />
              <div className="absolute bottom-5 inset-x-5 flex items-center justify-between p-4 rounded-2xl bg-black/70 backdrop-blur-md border border-white/10">
                <div>
                  <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-gold">LOCATION &amp; STATUS</p>
                  <p className="font-serifDisplay text-base font-bold text-white mt-0.5">Lagos, Nigeria // Active</p>
                </div>
                <span className="flex h-3 w-3 rounded-full bg-cyber-emerald animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Technical Capabilities Matrix */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="font-technical text-xs uppercase tracking-[0.25em] text-gold font-semibold">
              CORE TECHNICAL CAPABILITIES
            </p>
            <h3 className="font-serifDisplay text-3xl sm:text-4xl font-bold text-white">
              The Architecture Stack
            </h3>
            <p className="font-technical text-sm text-ink/75">
              A comprehensive toolkit spanning backend orchestration, neural AI evaluation, and product design systems.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article
                  key={group.title}
                  className={`glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between transition-all duration-300 ${group.borderColor}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${group.color}`}>
                        <Icon size={24} />
                      </div>
                      <span className="font-technical text-[10px] uppercase tracking-widest text-muted bg-white/5 px-2.5 py-1 rounded-full">
                        VERIFIED STACK
                      </span>
                    </div>
                    <h4 className="font-serifDisplay text-xl sm:text-2xl font-bold text-white mb-4">
                      {group.title}
                    </h4>
                  </div>

                  <ul className="flex flex-wrap gap-2 pt-4 border-t border-white/10 mt-4">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-white/10 bg-black/40 px-3 py-1.5 font-technical text-[11px] uppercase tracking-[0.14em] text-ink/90"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Education & Design-a-thon Positioning Grid */}
        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Education Card */}
          <article className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 md:p-10 border border-white/10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-technical text-xs uppercase tracking-[0.25em] text-gold font-bold flex items-center gap-2">
                  <GraduationCap size={18} />
                  <span>ACADEMIC FOUNDATION</span>
                </span>
                <span className="font-technical text-xs bg-gold/10 text-gold border border-gold/30 px-3 py-1 rounded-full font-semibold">
                  2028 EXPECTED
                </span>
              </div>

              <h3 className="font-serifDisplay text-2xl sm:text-3xl font-bold text-white leading-snug">
                Bachelor of Engineering in Software Engineering
              </h3>

              <p className="font-technical text-sm text-gold font-semibold">
                Pan-Atlantic University // Lagos, Nigeria
              </p>

              <p className="font-technical text-sm leading-relaxed text-ink/80 pt-2 border-t border-white/10">
                Current standing: 200 Level. Intensive coursework focusing on Software Systems Analysis &amp; Design, Relational Database Management, Advanced Data Structures &amp; Algorithms, Operating Systems, Computer Architecture, and Cloud Systems Development.
              </p>
            </div>

            <div className="bg-black/50 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
              <span className="font-technical text-xs text-muted uppercase">STATUS</span>
              <span className="font-technical text-xs text-cyber-emerald font-semibold flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-cyber-emerald animate-pulse" />
                Active Engineering Student
              </span>
            </div>
          </article>

          {/* Positioning / Design-a-thon Winner Card */}
          <article className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 md:p-10 border border-gold/40 flex flex-col justify-between space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gold/10 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="font-technical text-xs uppercase tracking-[0.25em] text-gold font-bold flex items-center gap-2">
                  <Trophy size={18} className="text-gold animate-bounce" />
                  <span>AWARD-WINNING PRODUCT DESIGN</span>
                </span>
                <span className="font-technical text-xs bg-cyber-emerald/20 text-cyber-emerald border border-cyber-emerald/40 px-3 py-1 rounded-full font-semibold">
                  1ST PLACE WINNER // NOV 2025
                </span>
              </div>

              <h3 className="font-serifDisplay text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                Systems in Motion: Campus Design-a-thon
              </h3>

              <p className="font-technical text-sm sm:text-base leading-relaxed text-ink/85">
                Led the UI/UX design and architectural strategy for a Smart Energy Management System. Created an operational command surface for facility managers that translated hardware occupancy sensor signals into real-time grid efficiency controls.
              </p>
            </div>

            {/* Embed our high-tech interactive Design-a-thon schematic */}
            <div className="relative z-10 pt-2">
              <ProjectBanner slug="campus-design-a-thon" title="Winner, Campus Design-a-thon" compact={true} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
