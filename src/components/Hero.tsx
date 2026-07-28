import { ArrowDown, Cpu, DownloadSimple, ShieldCheck, Sparkle, TerminalWindow } from "@phosphor-icons/react";

export default function Hero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-void pt-24 md:pt-32 pb-16 flex flex-col justify-center border-b border-white/10" id="home">
      {/* Dynamic Ambient Background Lighting */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[160px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyber-cyan/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Background Portrait Blend */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Portrait of Adongo Kelvin - Senior Systems & Automations Engineer"
          className="h-full w-full object-cover object-[50%_25%] opacity-[0.55] md:ml-auto md:w-[60%] md:object-[75%_20%] md:opacity-85 mix-blend-luminosity hover:mix-blend-normal transition-all duration-1000"
          src="/assets/adongo-kelvin.png"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/85 to-void/30 md:from-void md:via-void/75 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-void/60" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 my-auto">
        {/* Top Telemetry Beacon */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 backdrop-blur-md mb-8 shadow-glow">
          <span className="flex h-2 w-2 rounded-full bg-gold animate-pulse" />
          <span className="font-technical text-[11px] uppercase tracking-[0.22em] text-gold font-bold">
            SYSTEMS &amp; AUTOMATIONS ARCHITECT // LAGOS, NG
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-end justify-between">
          <div className="lg:col-span-8 space-y-8">
            <h1 className="font-serifDisplay text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-white leading-[1.02]">
              Adongo <br />
              <span className="text-gold bg-gradient-to-r from-gold via-yellow-200 to-gold bg-clip-text text-transparent">
                Kelvin.
              </span>
            </h1>

            <p className="max-w-2xl border-l-2 border-gold/50 pl-6 font-technical text-base sm:text-lg md:text-xl leading-relaxed text-ink/90">
              I architect and deploy decoupled automation engines, asynchronous data pipelines, and operational product interfaces that transform noisy infrastructure into high-throughput business systems.
            </p>

            {/* Interactive Proof Chips */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 font-technical text-xs uppercase tracking-[0.16em] text-ink/80 hover:border-gold/50 hover:text-gold transition-colors">
                <Cpu size={16} className="text-gold" />
                <span>n8n Orchestration</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 font-technical text-xs uppercase tracking-[0.16em] text-ink/80 hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-colors">
                <TerminalWindow size={16} className="text-cyber-cyan" />
                <span>PostgreSQL &amp; Docker</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 font-technical text-xs uppercase tracking-[0.16em] text-ink/80 hover:border-cyber-emerald/50 hover:text-cyber-emerald transition-colors">
                <ShieldCheck size={16} className="text-cyber-emerald" />
                <span>Decoupled 3-Tier Architecture</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 font-technical text-xs uppercase tracking-[0.16em] text-ink/80 hover:border-gold/50 hover:text-gold transition-colors">
                <Sparkle size={16} className="text-gold" />
                <span>Award-Winning UI/UX</span>
              </span>
            </div>

            {/* Magnetic CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-gold bg-gold px-8 py-4 font-technical text-xs uppercase tracking-[0.2em] text-black font-bold transition-all duration-300 hover:bg-gold-light hover:shadow-glow group"
              >
                <span>Inspect Architecture</span>
                <ArrowDown size={16} className="transition-transform group-hover:translate-y-1" />
              </a>
              <a
                href="/docs/Adongo-KelvinCV.docx"
                download="Adongo-KelvinCV.docx"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 bg-white/[0.03] px-7 py-4 font-technical text-xs uppercase tracking-[0.2em] text-ink/90 transition-all duration-300 hover:bg-white/10 hover:border-white/50 group"
              >
                <DownloadSimple size={16} className="text-gold transition-transform group-hover:-translate-y-0.5" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Bottom Status Tile */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <article className="w-full sm:max-w-sm rounded-3xl border border-white/15 bg-black/60 p-6 backdrop-blur-xl shadow-luxe space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-[0.2em] text-gold font-bold">
                  <span className="h-2 w-2 rounded-full bg-cyber-emerald animate-pulse" />
                  <span>OPERATIONAL FOCUS</span>
                </div>
                <span className="font-technical text-[10px] bg-white/10 px-2 py-0.5 rounded text-ink/70">2026</span>
              </div>
              <div>
                <p className="font-serifDisplay text-lg font-bold text-white leading-snug">
                  Cloud Systems, Resilient Automation &amp; Product Interfaces
                </p>
                <p className="font-technical text-xs text-ink/70 mt-2 leading-relaxed">
                  Available for senior automation contracts, pipeline design, and high-velocity engineering consultations.
                </p>
              </div>
              <div className="pt-2 flex items-center justify-between font-technical text-xs text-gold">
                <span>BASE: LAGOS, NIGERIA</span>
                <a href="#contact" className="hover:underline flex items-center gap-1">
                  <span>Contact</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
