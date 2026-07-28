import { useState, useEffect } from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import { House, User, Cpu, EnvelopeSimple } from "@phosphor-icons/react";
import About from "./components/About";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ProjectDetail from "./pages/ProjectDetail";

const navLinks = [
  { href: "#home", label: "Home", icon: House },
  { href: "#about", label: "About", icon: User },
  { href: "#projects", label: "Architecture", icon: Cpu },
  { href: "#contact", label: "Contact", icon: EnvelopeSimple }
];

export default function App() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const desktopNav = (
    <header className={`hidden md:flex fixed top-4 left-0 right-0 z-50 justify-center transition-all duration-500 px-6 ${scrolled ? "top-3" : "top-6"}`}>
      <nav className={`flex items-center justify-between gap-8 rounded-full border border-white/15 px-6 py-3 transition-all duration-500 shadow-luxe backdrop-blur-2xl ${scrolled ? "bg-black/85 border-white/25 scale-[0.98] py-2.5" : "bg-black/50"}`}>
        <Link 
          className="font-serifDisplay text-lg font-bold tracking-[0.2em] text-gold hover:text-white transition-colors duration-300 flex items-center gap-1.5" 
          to="/"
        >
          <span>A.O.K.</span>
          <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
        </Link>

        <ul className="flex items-center gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.href}>
                <a
                  className="flex items-center gap-2 rounded-full px-4 py-2 font-technical text-xs uppercase tracking-[0.16em] text-ink/75 transition-all duration-300 hover:bg-white/10 hover:text-gold"
                  href={`/${link.href}`}
                >
                  <Icon size={16} />
                  <span>{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Live Contract Status Beacon */}
        <div className="flex items-center gap-2.5 rounded-full bg-cyber-emerald/10 border border-cyber-emerald/30 px-3.5 py-1.5">
          <span className="h-2 w-2 rounded-full bg-cyber-emerald animate-pulse" />
          <span className="font-technical text-[10px] uppercase tracking-[0.15em] text-cyber-emerald font-semibold whitespace-nowrap">
            Available for Contracts
          </span>
        </div>
      </nav>
    </header>
  );

  const mobileNav = (
    <nav className="fixed bottom-5 left-1/2 z-50 flex w-[92%] max-w-sm -translate-x-1/2 items-center justify-between rounded-full border border-white/20 bg-black/80 px-5 py-3 backdrop-blur-2xl shadow-[0_15px_40px_rgba(0,0,0,0.7)] md:hidden">
      <Link
        to="/"
        className="font-serifDisplay text-sm font-bold tracking-widest text-gold pr-2 border-r border-white/10"
        aria-label="Home logo"
      >
        AOK
      </Link>
      
      <div className="flex items-center gap-1">
        {navLinks.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.href}
              title={link.label}
              aria-label={link.label}
              className="flex items-center justify-center rounded-full p-2.5 text-ink/70 hover:bg-white/10 hover:text-gold transition-all"
              href={`/${link.href}`}
            >
              <Icon size={20} />
            </a>
          );
        })}
      </div>

      <div className="flex items-center justify-center pl-2 border-l border-white/10">
        <span 
          className="flex h-2.5 w-2.5 rounded-full bg-cyber-emerald animate-pulse" 
          title="Available for Contracts" 
          aria-label="Available for Contracts"
        />
      </div>
    </nav>
  );

  function HomePage() {
    return (
      <main className="pb-28 md:pb-0">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    );
  }

  return (
    <div className="bg-void text-ink min-h-screen selection:bg-gold/30 selection:text-white">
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
