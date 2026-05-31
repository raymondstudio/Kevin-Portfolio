import { EnvelopeSimple, GlobeSimple, LinkedinLogo, Phone } from "@phosphor-icons/react";

const channels = [
  { label: "Email", value: "oryiman.adongo@pau.edu.ng", type: "email", link: "mailto:oryiman.adongo@pau.edu.ng" },
  { label: "Location", value: "Lagos, Nigeria", type: "location" },
  { label: "Telephone", value: "+234 912 569 4168", type: "phone", link: "tel:+2349125694168" }
];

export default function Contact() {
  return (
    <section className="bg-charcoal" id="contact">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/[0.03] p-6 backdrop-blur-xl md:p-10">
          <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">Contact</p>
          <h2 className="mt-4 font-serifDisplay text-4xl md:text-6xl">Let&apos;s build something reliable</h2>
          <p className="mt-5 max-w-2xl font-technical text-base leading-relaxed text-ink/80">
            Contact me for automation architecture, cloud-ready systems, product design, and technical collaborations.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {channels.map((channel) => (
              <article
                key={channel.label}
                className="rounded-2xl border border-white/15 bg-black/30 p-5 transition-transform hover:-translate-y-1 hover:scale-[1.01]"
              >
                <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-muted">
                  {channel.label}
                </p>
                <p className="mt-3 font-technical text-base text-ink">
                  {channel.link ? (
                    <a
                      href={channel.link}
                      className="hover:text-gold transition"
                      target={channel.type === "location" ? undefined : "_blank"}
                      rel={channel.type === "location" ? undefined : "noopener noreferrer"}
                    >
                      {channel.value}
                    </a>
                  ) : (
                    channel.value
                  )}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:oryiman.adongo@pau.edu.ng"
              className="rounded border border-gold/80 px-5 py-3 font-technical text-xs uppercase tracking-[0.16em] text-gold transition hover:bg-gold/10"
            >
              Send Email
            </a>
            <a
              href="/docs/Adongo-KelvinCV.docx"
              download="Adongo-KelvinCV.docx"
              className="rounded border border-white/30 px-5 py-3 font-technical text-xs uppercase tracking-[0.16em] text-ink/85 transition hover:bg-white/5"
            >
              Download CV
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
            <a
              href="https://www.linkedin.com/in/adongo-oryiman"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 font-technical text-xs uppercase tracking-[0.16em] text-ink/80 transition hover:text-gold"
            >
              <LinkedinLogo size={18} />
              LinkedIn
            </a>
            <a
              href="https://kelvinadongo.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 font-technical text-xs uppercase tracking-[0.16em] text-ink/80 transition hover:text-gold"
            >
              <GlobeSimple size={18} />
              Portfolio
            </a>
            <a
              href="mailto:oryiman.adongo@pau.edu.ng"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 font-technical text-xs uppercase tracking-[0.16em] text-ink/80 transition hover:text-gold"
            >
              <EnvelopeSimple size={18} />
              Email
            </a>
            <a
              href="tel:+2349125694168"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 font-technical text-xs uppercase tracking-[0.16em] text-ink/80 transition hover:text-gold"
            >
              <Phone size={18} />
              Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
