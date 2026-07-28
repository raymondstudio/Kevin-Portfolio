import { 
  ArrowUpRight, 
  EnvelopeSimple, 
  GlobeSimple, 
  LinkedinLogo, 
  MapPin, 
  Phone, 
  Sparkle, 
  TerminalWindow 
} from "@phosphor-icons/react";

const contactChannels = [
  { 
    label: "DIRECT EMAIL", 
    value: "oryiman.adongo@pau.edu.ng", 
    type: "email", 
    link: "mailto:oryiman.adongo@pau.edu.ng",
    icon: EnvelopeSimple,
    description: "Best for contract inquiries & architectural briefs" 
  },
  { 
    label: "OPERATIONAL BASE", 
    value: "Lagos, Nigeria // UTC+1", 
    type: "location",
    icon: MapPin,
    description: "Available for remote global automation systems" 
  },
  { 
    label: "SECURE TELEPHONE", 
    value: "+234 912 569 4168", 
    type: "phone", 
    link: "tel:+2349125694168",
    icon: Phone,
    description: "Direct line for urgent engineering consultations" 
  }
];

export default function Contact() {
  return (
    <section className="bg-void py-24 md:py-32 relative overflow-hidden border-b border-white/10" id="contact">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto w-full max-w-7xl px-6 md:px-12 relative z-10">
        <div className="glass-card rounded-3xl p-8 sm:p-12 md:p-16 border border-white/15 relative overflow-hidden">
          {/* Subtle top spotlight border */}
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
              <p className="font-technical text-xs uppercase tracking-[0.25em] text-gold font-bold">
                INITIATE COLLABORATION
              </p>
            </div>

            <h2 className="font-serifDisplay text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-tight">
              Let&apos;s build something reliable.
            </h2>

            <p className="font-technical text-base sm:text-lg leading-relaxed text-ink/85 border-l-2 border-gold/40 pl-5">
              Available for senior automation contracts, decoupled cloud pipeline engineering, asynchronous telemetry architecture, and high-velocity UI/UX design consultations.
            </p>
          </div>

          {/* Contact Channels Grid */}
          <div className="mt-12 md:mt-16 grid gap-6 md:grid-cols-3">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;
              return (
                <article
                  key={channel.label}
                  className="rounded-2xl border border-white/10 bg-black/60 p-6 backdrop-blur-xl transition-all duration-300 hover:border-gold/50 hover:-translate-y-1 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted">
                        {channel.label}
                      </span>
                      <Icon size={20} className="text-gold group-hover:scale-110 transition-transform" />
                    </div>
                    
                    <p className="font-technical text-sm sm:text-base text-white font-semibold break-all">
                      {channel.link ? (
                        <a
                          href={channel.link}
                          className="hover:text-gold transition-colors flex items-center gap-1.5"
                          target={channel.type === "location" ? undefined : "_blank"}
                          rel={channel.type === "location" ? undefined : "noopener noreferrer"}
                        >
                          <span>{channel.value}</span>
                          <ArrowUpRight size={14} className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      ) : (
                        channel.value
                      )}
                    </p>
                  </div>

                  <p className="font-technical text-xs text-ink/60 mt-4 pt-4 border-t border-white/5">
                    {channel.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Magnetic Primary Action Buttons */}
          <div className="mt-12 flex flex-wrap items-center gap-4 pt-8 border-t border-white/10">
            <a
              href="mailto:oryiman.adongo@pau.edu.ng?subject=Automation%20Engineering%20Contract%20Inquiry"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-gold bg-gold px-8 py-4 font-technical text-xs uppercase tracking-[0.2em] text-black font-bold transition-all duration-300 hover:bg-gold-light hover:shadow-glow group"
            >
              <EnvelopeSimple size={18} />
              <span>Send Direct Brief</span>
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="/docs/Adongo-KelvinCV.docx"
              download="Adongo-KelvinCV.docx"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 bg-white/[0.03] px-8 py-4 font-technical text-xs uppercase tracking-[0.2em] text-ink/90 transition-all duration-300 hover:bg-white/10 hover:border-white/50 group"
            >
              <TerminalWindow size={18} className="text-gold" />
              <span>Download Engineering CV</span>
            </a>
          </div>

          {/* Bottom Social & Professional Links */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 pt-8 border-t border-white/10 font-technical text-xs">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="text-muted uppercase tracking-wider text-[11px]">VERIFIED NETWORK:</span>
              <a
                href="https://www.linkedin.com/in/adongo-oryiman"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-ink/80 hover:border-gold/50 hover:text-gold transition-all"
              >
                <LinkedinLogo size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={12} />
              </a>
              <a
                href="https://kelvinadongo.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-ink/80 hover:border-gold/50 hover:text-gold transition-all"
              >
                <GlobeSimple size={16} />
                <span>Vercel Deploy</span>
                <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="flex items-center gap-2 text-ink/60 text-[11px]">
              <Sparkle size={14} className="text-gold animate-spin-slow" />
              <span>HANDCRAFTED IN LAGOS FOR GLOBAL DEPLOYMENT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
