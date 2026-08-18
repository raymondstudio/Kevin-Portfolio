import { ArrowRight, ArrowDown } from "@phosphor-icons/react";

const focus = ["n8n Orchestration", "PostgreSQL / Docker", "Operational UI/UX"];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[100dvh] overflow-hidden bg-void flex items-center border-b hairline"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-28 md:grid-cols-12 md:px-12 md:pt-24 lg:gap-6">
        {/* Left: editorial masthead */}
        <div className="md:col-span-7 lg:col-span-7 animate-fade-up">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-10 rule-gold" />
            <p className="font-technical text-[11px] uppercase tracking-[0.3em] text-gold">
              Systems &amp; Automations Engineer
            </p>
          </div>

          <h1 className="font-serifDisplay text-[clamp(3.2rem,11vw,8.5rem)] font-medium leading-[0.92] tracking-[-0.02em] text-bone text-balance">
            Adongo
            <br />
            <span className="italic font-semibold text-gold pb-2">Kelvin</span>
          </h1>

          <p className="mt-8 max-w-md font-technical text-sm leading-relaxed text-ink/80 md:text-base">
            I architect decoupled automation engines and data pipelines that turn
            noisy infrastructure into reliable, high-throughput systems.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 font-technical text-[11px] font-bold uppercase tracking-[0.22em] text-void transition-colors duration-300 hover:bg-gold-light"
            >
              <span>View Selected Work</span>
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="/docs/Adongo-KelvinCV.docx"
              download="Adongo-KelvinCV.docx"
              className="group inline-flex items-center justify-center gap-3 border border-bone/25 px-8 py-4 font-technical text-[11px] uppercase tracking-[0.22em] text-ink/85 transition-colors duration-300 hover:border-gold/60 hover:text-gold"
            >
              <span>Download CV</span>
              <ArrowDown size={15} className="text-gold transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>

          <ul className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t hairline pt-6">
            {focus.map((item) => (
              <li
                key={item}
                className="font-technical text-[11px] uppercase tracking-[0.16em] text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: portrait, editorial frame, warm duotone, no blur orbs */}
        <div className="md:col-span-5 lg:col-span-5">
          <figure className="relative mx-auto max-w-sm md:ml-auto md:mr-0">
            <div className="relative overflow-hidden border hairline">
              <img
                alt="Adongo Kelvin, Systems and Automations Engineer, standing in a gallery of West African artifacts"
                src="/assets/adongo-kelvin.png"
                className="aspect-[4/5] w-full object-cover object-[center_15%] grayscale-[0.15] contrast-[1.05]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/25 to-transparent" />
              <div className="pointer-events-none absolute inset-0 mix-blend-soft-light bg-gold/10" />
            </div>
            {/* corner tick marks */}
            <span className="pointer-events-none absolute -left-2 -top-2 h-5 w-5 border-l border-t border-gold/70" />
            <span className="pointer-events-none absolute -bottom-2 -right-2 h-5 w-5 border-b border-r border-gold/70" />

            <figcaption className="mt-4 flex items-center justify-between font-technical text-[10px] uppercase tracking-[0.2em] text-muted">
              <span>Lagos, Nigeria</span>
              <span className="text-gold">UTC+1 / Active</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
