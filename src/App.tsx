import { Link, Routes, Route, useLocation } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ProjectDetail from "./pages/ProjectDetail";

const links = [
  { href: "#home", label: "Home", icon: HomeIcon },
  { href: "#about", label: "About", icon: UserIcon },
  { href: "#projects", label: "Projects", icon: ProjectsIcon },
  { href: "#contact", label: "Contact", icon: MailIcon }
];

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M4 11.5L12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5a.5.5 0 0 1-.5-.5V15a2 2 0 0 0-2-2H12a2 2 0 0 0-2 2v5.5a.5.5 0 0 1-.5.5H5a1 1 0 0 1-1-1v-8.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 20a7.5 7.5 0 0 1 15 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectsIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none">
      <rect x="4" y="4" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="14" y="4" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="4" y="14" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="14" y="14" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5v9A1.5 1.5 0 0 1 18.5 18h-13A1.5 1.5 0 0 1 4 16.5v-9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m5.5 7.5 6.5 5 6.5-5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function App() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const shell = (
    <>
      <header className="hidden md:block sticky top-0 z-50 border-b border-white/10 bg-charcoal/90 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <Link className="font-serifDisplay text-lg tracking-[0.25em] text-gold" to="/">
            A.O.K.
          </Link>
          <ul className="flex items-center gap-4 md:gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  className="flex items-center gap-2 rounded-full px-3 py-2 text-ink/75 transition hover:bg-white/5 hover:text-gold"
                  href={link.href}
                >
                  <link.icon className="h-5 w-5" />
                  <span className="sr-only">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <nav className="fixed bottom-4 left-1/2 z-50 flex w-[90%] max-w-md -translate-x-1/2 items-center justify-between rounded-full border border-white/15 bg-black/45 px-6 py-3 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.45)] md:hidden">
        {links.map((link, index) => (
          <a
            key={link.href}
            title={link.label}
            aria-label={link.label}
            className={`rounded-full p-2 transition ${index === 0 ? "text-gold" : "text-ink/65 hover:text-ink"}`}
            href={link.href}
          >
            <link.icon className="h-5 w-5" />
            <span className="sr-only">{link.label}</span>
          </a>
        ))}
      </nav>
    </>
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
    <div className="bg-charcoal text-ink">
      {isHomePage ? shell : null}

      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<ProjectDetail />} path="/projects/:slug" />
      </Routes>
    </div>
  );
}
