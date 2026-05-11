import About from "./components/About";
import Hero from "./components/Hero";
import Projects from "./components/Projects";

const links = [
  { href: "#hero", label: "Hero" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" }
];

export default function App() {
  return (
    <div className="bg-charcoal text-ink">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-charcoal/90 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <p className="font-serifDisplay text-lg tracking-[0.25em] text-gold">A.K PORTFOLIO</p>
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

      <main>
        <Hero />
        <About />
        <Projects />
      </main>
    </div>
  );
}
