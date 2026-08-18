import {
  ArrowUpRight,
  EnvelopeSimple,
  LinkedinLogo,
  GlobeSimple,
  DownloadSimple
} from "@phosphor-icons/react";

const contactChannels = [
  {
    label: "Direct Email",
    value: "oryiman.adongo@pau.edu.ng",
    link: "mailto:oryiman.adongo@pau.edu.ng",
    description: "Best for contract inquiries & architectural briefs"
  },
  {
    label: "Operational Base",
    value: "Lagos, Nigeria // UTC+1",
    description: "Available for remote global automation systems"
  },
  {
    label: "Secure Telephone",
    value: "+234 912 569 4168",
    link: "tel:+2349125694168",
    description: "Direct line for urgent engineering consultations"
  }
];

export default function Contact() {
  return (
    <section id="contact" className="relative bg-void pt-24 md:pt-36">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid gap-12 border-b hairline pb-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-10 rule-gold" />
              <p className="font-technical text-[11px] uppercase tracking-[0.3em] text-gold">
                Initiate Collaboration
              </p>
            </div>
            <h2 className="font-serifDisplay text-5xl font-medium leading-[0.98] tracking-tight text-bone sm:text-6xl md:text-7xl text-balance">
              Let&apos;s build something{" "}
              <span className="italic text-gold">reliable</span>.
            </h2>
            <p className="mt-8 max-w-lg font-technical text-sm leading-relaxed text-ink/80 md:text-base">
              Available for senior automation contracts, decoupled cloud pipeline
              engineering, asynchronous telemetry architecture, and high-velocity
              UI/UX design consultations.
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <a
              href="mailto:oryiman.adongo@pau.edu.ng?subject=Automation%20Engineering%20Contract%20Inquiry"
              className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 font-technical text-[11px] font-bold uppercase tracking-[0.22em] text-void transition-colors duration-300 hover:bg-gold-light"
            >
              <EnvelopeSimple size={16} />
              <span>Send Direct Brief</span>
              <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="/docs/Adongo-KelvinCV.docx"
              download="Adongo-KelvinCV.docx"
              className="group inline-flex items-center justify-center gap-3 border border-bone/25 px-8 py-4 font-technical text-[11px] uppercase tracking-[0.22em] text-ink/85 transition-colors duration-300 hover:border-gold/60 hover:text-gold"
            >
              <DownloadSimple size={16} className="text-gold" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Contact channels */}
        <div className="grid gap-px border-x border-b hairline bg-[rgba(230,220,200,0.12)] md:grid-cols-3">
          {contactChannels.map((channel) => (
            <article key={channel.label} className="group bg-void p-7 md:p-8">
              <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted">
                {channel.label}
              </p>
              <p className="mt-4 font-serifDisplay text-lg font-medium text-bone">
                {channel.link ? (
                  <a
                    href={channel.link}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
                  >
                    <span className="break-all">{channel.value}</span>
                    <ArrowUpRight size={14} className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                ) : (
                  channel.value
                )}
              </p>
              <p className="mt-4 border-t hairline pt-4 font-technical text-xs leading-relaxed text-ink/55">
                {channel.description}
              </p>
            </article>
          ))}
        </div>

        {/* Footer */}
        <footer className="flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted">
              Verified Network
            </span>
            <a
              href="https://www.linkedin.com/in/adongo-oryiman"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border hairline px-4 py-2 font-technical text-[10px] uppercase tracking-[0.16em] text-ink/75 transition-colors hover:border-gold/50 hover:text-gold"
            >
              <LinkedinLogo size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://kelvinadongo.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border hairline px-4 py-2 font-technical text-[10px] uppercase tracking-[0.16em] text-ink/75 transition-colors hover:border-gold/50 hover:text-gold"
            >
              <GlobeSimple size={15} />
              <span>Live Deploy</span>
            </a>
          </div>
          <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted">
            Adongo Kelvin &copy; 2026
          </p>
        </footer>
      </div>
    </section>
  );
}
