const channels = [
  { label: "Email", value: "oryiman.adongo@pau.edu.ng", type: "email", link: "mailto:oryiman.adongo@pau.edu.ng" },
  { label: "Location", value: "Lagos, Nigeria", type: "location" },
  { label: "Telephone", value: "+23490125694168", type: "phone", link: "tel:+23490125694168" }
];

export default function Contact() {
  return (
    <section className="bg-charcoal" id="contact">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/[0.03] p-6 backdrop-blur-xl md:p-10">
          <p className="font-technical text-xs uppercase tracking-[0.2em] text-gold">Contact</p>
          <h2 className="mt-4 font-serifDisplay text-4xl md:text-6xl">Initiate Inquiry</h2>
          <p className="mt-5 max-w-2xl font-technical text-base leading-relaxed text-ink/80">
            Reach out for automation architecture, platform modernization, and performance-focused
            systems design engagements.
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
                    <a href={channel.link} className="hover:text-gold transition" target={channel.type === 'location' ? undefined : '_blank'} rel={channel.type === 'location' ? undefined : 'noopener noreferrer'}>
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
            <a href="mailto:oryiman.adongo@pau.edu.ng"><button className="rounded border border-gold/80 px-5 py-3 font-technical text-xs uppercase tracking-[0.16em] text-gold transition hover:bg-gold/10">
              Send Message
            </button> </a>
            <a href="./public/docs/Adongo-KelvinCV.docx" download="Adongo-KelvinCV.docx"><button className="rounded border border-white/30 px-5 py-3 font-technical text-xs uppercase tracking-[0.16em] text-ink/85 transition hover:bg-white/5">
              Download CV
            </button> </a>
            <div className="ml-3 mt-2 flex items-center gap-4 social-links">
              <a
                href="https://www.linkedin.com/in/adongo-oryiman"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex items-center gap-2 text-ink/80 hover:text-gold transition"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6C1.12 6 0 4.88 0 3.5C0 2.12 1.12 1 2.5 1C3.87 1 4.98 2.12 4.98 3.5ZM0.5 8H4.5V24H0.5V8Z" transform="translate(4,2)" />
                  <path d="M7.5 8H11.1V10.1H11.2C11.8 9 13.4 7.9 15.6 7.9C19.8 7.9 20.4 10.6 20.4 14.1V24H16.4V15.3C16.4 13.1 16.3 10.5 13.4 10.5C10.5 10.5 10 12.8 10 15.1V24H6V8H7.5Z" transform="translate(0,0)" />
                </svg>
              </a>
              <a
                href="https://wa.me/23490125694168"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex items-center gap-2 text-ink/80 hover:text-gold transition"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.52 3.48A11.86 11.86 0 0012 0C5.37 0 .08 4.6.08 10.26c0 1.81.47 3.5 1.36 5.02L0 24l8.03-2.08a11.98 11.98 0 005.97 1.6c6.63 0 11.92-4.6 11.92-10.26 0-2.74-1.07-5.28-3.4-7.28zM12 21.5a9.7 9.7 0 01-5.07-1.39l-.36-.22-4.77 1.24 1.3-4.66-.23-.38A9.6 9.6 0 012.4 10.26C2.4 6.01 6.39 2.6 12 2.6c2.88 0 5.57 1.12 7.6 3.12 2.02 2 3.16 4.62 3.16 7.03 0 5.25-4.98 8.75-11.76 8.75z" />
                  <path d="M17.5 14.2c-.3-.15-1.76-.87-2.03-.97-.27-.1-.46-.15-.66.15-.2.3-.8.97-.98 1.17-.18.2-.36.22-.66.07-.3-.15-1.27-.47-2.42-1.48-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.36.45-.54.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.58-.9-2.17-.24-.57-.48-.48-.66-.49l-.56-.01c-.2 0-.52.07-.8.37-.28.3-1.08 1.05-1.08 2.57 0 1.52 1.1 3 1.26 3.21.17.22 2.18 3.4 5.28 4.77 3.1 1.37 3.1.91 3.66.85.56-.05 1.8-.73 2.05-1.44.25-.7.25-1.3.18-1.44-.07-.14-.27-.22-.56-.37z" />
                </svg>
              </a>
              <a
                href="https://www.figma.com/@yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="
                Figma"
                className="flex items-center gap-2 text-ink/80 hover:text-gold transition"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="6" height="6" rx="3" fill="currentColor" />
                  <path d="M15 3h3a3 3 0 010 6h-3V3z" fill="currentColor"/>
                  <path d="M15 12a3 3 0 110 6 3 3 0 010-6z" fill="currentColor"/>
                  <path d="M9 15a3 3 0 110 6 3 3 0 010-6z" fill="currentColor"/>
                </svg>
              </a>
              <a
                href="https://github.com/AdongoOryiman"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex items-center gap-2 text-ink/80 hover:text-gold transition"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 .5C5.73.5.88 5.34.88 11.61c0 4.73 3.07 8.74 7.33 10.16.54.1.74-.23.74-.52 0-.25-.01-.91-.01-1.79-2.98.65-3.61-1.43-3.61-1.43-.48-1.22-1.17-1.55-1.17-1.55-.96-.66.07-.65.07-.65 1.06.08 1.62 1.09 1.62 1.09.94 1.61 2.47 1.15 3.07.88.1-.68.37-1.15.67-1.41-2.38-.27-4.88-1.19-4.88-5.29 0-1.17.42-2.12 1.11-2.87-.11-.28-.48-1.39.11-2.9 0 0 .91-.29 2.98 1.1a10.28 10.28 0 012.71-.36c.92 0 1.85.12 2.71.36 2.06-1.39 2.97-1.1 2.97-1.1.59 1.51.22 2.62.11 2.9.69.75 1.11 1.7 1.11 2.87 0 4.11-2.5 5.01-4.88 5.28.38.33.72.98.72 1.98 0 1.43-.01 2.58-.01 2.93 0 .29.19.63.75.52C20.05 20.35 23.12 16.34 23.12 11.61 23.12 5.34 18.27.5 12 .5z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
