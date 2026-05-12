import About from "./components/About";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Projects from "./components/Projects";

const links = [
  { href: "#home", label: "Home", icon: "home" },
  { href: "#about", label: "About", icon: "person" },
  { href: "#projects", label: "Projects", icon: "layers" },
  { href: "#contact", label: "Contact", icon: "mail" }
];

export default function App() {
  return (
    <div className="bg-charcoal text-ink">
      <header className="hidden md:block sticky top-0 z-50 border-b border-white/10 bg-charcoal/90 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <p className="font-serifDisplay text-lg tracking-[0.25em] text-gold">A.K.</p>
          <ul className="flex items-center gap-4 md:gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  className="font-technical text-xs uppercase tracking-[0.18em] text-ink/75 transition hover:text-gold"
                  href={link.href}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="pb-28 md:pb-0">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      <nav className="fixed bottom-4 left-1/2 z-50 flex w-[90%] max-w-md -translate-x-1/2 items-center justify-between rounded-full border border-white/15 bg-black/45 px-6 py-3 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.45)] md:hidden">
        {links.map((link, index) => (
          <a
            key={link.href}
            title={link.label}
            aria-label={link.label}
            className={`rounded-full px-3 py-2 transition ${
              index === 0 ? "text-gold" : "text-ink/65 hover:text-ink"
            }`}
            href={link.href}
          >
            <span className="material-symbols-outlined text-lg">{link.icon}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
