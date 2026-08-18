import { useState, useEffect } from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ProjectDetail from "./pages/ProjectDetail";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#contact", label: "Contact" }
];

export default function App() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const desktopNav = (
    <header
      className={`hidden md:block fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-void/85 backdrop-blur-md border-b hairline" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 lg:px-12 h-[68px]">
        <Link
          to="/"
          className="font-serifDisplay text-xl font-semibold tracking-tight text-bone hover:text-gold transition-colors duration-300"
        >
          Adongo<span className="text-gold">.</span>
        </Link>

        <ul className="flex items-center gap-9">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={`/${link.href}`}
                className="link-underline font-technical text-[11px] uppercase tracking-[0.22em] text-ink/70 hover:text-bone transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/#contact"
          className="font-technical text-[11px] uppercase tracking-[0.22em] text-gold hover:text-gold-light transition-colors duration-300"
        >
          Available for contracts
        </a>
      </nav>
    </header>
  );

  const mobileNav = (
    <header className="md:hidden fixed inset-x-0 top-0 z-50 border-b hairline bg-void/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-6 h-14">
        <Link to="/" className="font-serifDisplay text-lg font-semibold tracking-tight text-bone">
          Adongo<span className="text-gold">.</span>
        </Link>
        <div className="flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              className="font-technical text-[10px] uppercase tracking-[0.2em] text-ink/70"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );

  function HomePage() {
    return (
      <main className="relative z-10 pt-14 md:pt-0">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    );
  }

  return (
    <div className="bg-void text-ink min-h-screen selection:bg-gold/30 selection:text-white">
      <div className="grain-overlay" aria-hidden="true" />
      {isHomePage ? (
        <>
          {desktopNav}
          {mobileNav}
        </>
      ) : null}

      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<ProjectDetail />} path="/projects/:slug" />
      </Routes>
    </div>
  );
}
