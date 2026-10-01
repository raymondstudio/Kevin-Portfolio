import { ArrowDown, Plus } from "@phosphor-icons/react";
import Reveal from "./Reveal";

const capabilities = [
  { title: "Systems that hold together.", description: "I connect services, structure data, and design asynchronous workflows with clear handoffs. The aim is a system that is as easy to maintain as it is to use.", tools: "Python, TypeScript, n8n, PostgreSQL, Docker, APIs" },
  { title: "Automation with a purpose.", description: "From intake scoring to relationship digests, I use AI where it helps someone make a decision. Clear outputs, thoughtful routing, and predictable state come first.", tools: "Gemini API, prompt design, JSON, state management" },
  { title: "Interfaces people understand.", description: "I bring the same care to the interface as the logic behind it. Information architecture, prototyping, and visual hierarchy turn complex operations into clear actions.", tools: "Figma, design systems, prototyping, operational UX" },
];

export default function About() {
  return <section id="about" className="about-section section-shell">
    <Reveal className="about-intro"><p className="eyebrow">A little about me</p><h2>I like making<br />complicated things<br /><span className="accent">feel simple.</span></h2></Reveal>
    <div className="about-content">
      <Reveal className="about-person"><div className="about-monogram" aria-hidden="true">KA<span>.</span></div><p>Engineer by training.<br />Designer by instinct.</p><a className="text-link" href="/docs/Adongo-KelvinCV.docx" download>Download my CV <ArrowDown size={18} /></a></Reveal>
      <div className="about-story"><Reveal><p className="about-lead">I’m Kelvin, a Systems and Automation Engineer based in Lagos. I work where backend logic meets the people who need to use it.</p><p>My work spans workflow automation, data pipelines, and product design. I’m studying Software Engineering at Pan-Atlantic University, and I led the design of a smart energy system that won the Campus Design-a-thon.</p></Reveal>
        <div className="capabilities">{capabilities.map((item, index) => <details className="capability" key={item.title} open={index === 0}><summary><span>{item.title}</span><Plus size={20} /></summary><div><p>{item.description}</p><p className="capability-tools">{item.tools}</p></div></details>)}</div>
      </div>
    </div>
    <Reveal className="recognition"><div><p className="eyebrow">Recognition</p><p className="recognition-title">Campus Design-a-thon</p><span>Lead UI/UX Designer</span></div><strong>1st<span>place</span></strong><div className="recognition-date">Smart Energy Management System<br /><span>November 2025</span></div></Reveal>
    <div className="education"><span>Pan-Atlantic University</span><span>B.Eng, Software Engineering</span><span>Expected 2028</span></div>
  </section>;
}

