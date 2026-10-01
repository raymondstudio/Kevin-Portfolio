import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "@phosphor-icons/react";
import Reveal from "./Reveal";

export default function Contact() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copyEmail() {
    clearTimeout(timer.current);
    try { await navigator.clipboard.writeText("oryiman.adongo@pau.edu.ng"); setCopyState("copied"); } catch { setCopyState("failed"); }
    timer.current = setTimeout(() => setCopyState("idle"), 3500);
  }
  return <section id="contact" className="contact-section section-shell">
    <Reveal><p className="eyebrow">Have something in mind?</p><a className="contact-title" href="mailto:oryiman.adongo@pau.edu.ng"><h2>Let’s make<br />it work<span>.</span></h2><ArrowUpRight weight="light" /></a></Reveal>
    <div className="contact-details"><div><p>For a new project, a collaboration,<br />or a conversation about what’s possible.</p><div className="email-line"><a href="mailto:oryiman.adongo@pau.edu.ng">oryiman.adongo@pau.edu.ng</a><button onClick={copyEmail} aria-label="Copy email address">{copyState === "copied" ? <Check size={20} /> : <Copy size={20} />}</button></div><p className="copy-status" role="status">{copyState === "copied" ? "Email copied." : copyState === "failed" ? "Select the email address to copy it, or click it to write." : ""}</p></div><div className="contact-links"><a href="https://www.linkedin.com/in/adongo-oryiman" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={18} /></a><a href="tel:+2349125694168">+234 912 569 4168 <ArrowUpRight size={18} /></a><span>Lagos, Nigeria</span></div></div>
    <footer className="site-footer"><span>© {new Date().getFullYear()} Kelvin Adongo</span><span>Thoughtfully built. Always evolving.</span><a href="#home">Back to top <ArrowUp size={16} /></a></footer>
  </section>;
}

