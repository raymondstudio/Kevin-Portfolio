import { ArrowDown, ArrowRight } from "@phosphor-icons/react";

const focus = ["n8n Orchestration", "PostgreSQL / Docker", "Operational UI/UX"];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[100dvh] overflow-hidden border-b hairline bg-void"
    >
      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1600px] flex-col px-6 pb-8 pt-24 md:px-12 md:pb-10 md:pt-28 lg:px-16">
        <div className="relative z-30 flex items-center gap-3 animate-fade-up">
          <span className="h-px w-8 rule-gold" />
          <p className="font-technical text-[10px] uppercase tracking-[0.28em] text-gold">
            Systems / Automation Engineer
          </p>
        </div>

        <div className="relative flex flex-1 flex-col justify-between pt-10 md:pt-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-0.08em] top-[7vh] z-0 select-none font-technical text-[clamp(4.1rem,14.3vw,14.5rem)] font-bold uppercase leading-[0.78] tracking-[-0.095em] text-charcoal/80 animate-fade-up"
          >
            <span className="block">Automation</span>
            <span className="block pl-[0.42em] text-bone/[0.13]">Engineer</span>
          </div>

          <figure className="pointer-events-none relative z-10 mx-auto mt-2 h-[clamp(24rem,67vh,52rem)] w-[min(84vw,37rem)] self-end overflow-hidden md:absolute md:right-[8%] md:top-[4vh] md:mt-0 md:h-[82vh] md:w-[min(44vw,43rem)] lg:right-[12%]">
            <img
              alt="Adongo Kelvin, Systems and Automation Engineer, standing in a gallery of West African artifacts"
              src="/assets/adongo-kelvin.png"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover object-[63%_18%] grayscale-[0.1] contrast-[1.05] md:object-[61%_18%]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-void/70" />
            <div className="pointer-events-none absolute inset-0 bg-gold/[0.035] mix-blend-soft-light" />
          </figure>

          <div className="relative z-20 mt-[-1.5rem] max-w-[34rem] md:mt-0 md:pt-[54vh] lg:pt-[57vh]">
            <h1 className="font-serifDisplay text-[clamp(3.6rem,10vw,8.8rem)] font-medium uppercase leading-[0.78] tracking-[-0.045em] text-bone animate-fade-up">
              <span className="block">Kelvin</span>
              <span className="block pl-[0.2em] italic text-gold">Adongo</span>
            </h1>

            <div className="mt-7 flex max-w-[28rem] flex-col gap-5 md:mt-8 md:ml-[8vw]">
              <p className="font-technical text-[10px] uppercase tracking-[0.24em] text-gold">
                Systems / Automation Engineer
              </p>
              <p className="max-w-md font-technical text-sm leading-relaxed text-ink/80 md:text-base">
                I build automation systems and data pipelines that turn complex
                operations into reliable, high-throughput infrastructure.
              </p>

              <div className="pointer-events-auto flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#projects"
                  className="group inline-flex items-center justify-center gap-3 bg-gold px-6 py-3.5 font-technical text-[10px] font-bold uppercase tracking-[0.2em] text-void transition-colors duration-300 hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span>View Selected Work</span>
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="/docs/Adongo-KelvinCV.docx"
                  download="Adongo-KelvinCV.docx"
                  className="group inline-flex items-center justify-center gap-3 border border-bone/25 px-6 py-3.5 font-technical text-[10px] uppercase tracking-[0.2em] text-ink/85 transition-colors duration-300 hover:border-gold/60 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span>Download CV</span>
                  <ArrowDown size={14} className="text-gold transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-30 mt-10 flex flex-col gap-4 border-t hairline pt-4 md:mt-0 md:flex-row md:items-end md:justify-between">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {focus.map((item) => (
                <li key={item} className="font-technical text-[9px] uppercase tracking-[0.14em] text-muted">
                  {item}
                </li>
              ))}
            </ul>
            <p className="font-technical text-[9px] uppercase tracking-[0.18em] text-muted">
              Lagos, Nigeria <span className="ml-3 text-gold">/ Available</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
