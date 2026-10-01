import { useEffect, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "@phosphor-icons/react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ProjectDetail from "./pages/ProjectDetail";

function HomePage() {
  return <main id="main"><Hero /><Projects /><About /><Contact /></main>;
}

export default function App() {
  const location = useLocation();
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try { const saved = localStorage.getItem("kelvin-theme"); if (saved === "light" || saved === "dark") return saved; } catch { /* Storage can be disabled. */ }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f1f1ee" : "#181918");
    try { localStorage.setItem("kelvin-theme", theme); } catch { /* Theme still works without storage. */ }
  }, [theme]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, location.key]);

  return <>
    <a className="skip-link" href={location.pathname === "/" ? "#projects" : "#case-main"}>Skip to content</a>
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="Adongo Kelvin, home">Adongo<span>.</span></Link>
      <nav aria-label="Main navigation">
        <Link to="/#about">About</Link>
        <Link to="/#projects">Work<span className="nav-count">04</span></Link>
        <Link to="/#contact">Contact <ArrowUpRight size={14} /></Link>
      </nav>
      <div className="header-end">
        <span className="availability">Available for collaborations</span>
        <button className="theme-toggle" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>
          {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
        </button>
      </div>
    </header>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects/:slug" element={<ProjectDetail />} />
      <Route path="*" element={<main className="not-found" id="case-main"><p className="eyebrow">Page not found</p><h1>Let’s get you<br />back on track.</h1><Link className="text-link" to="/">Back to the portfolio <ArrowUpRight /></Link></main>} />
    </Routes>
  </>;
}

