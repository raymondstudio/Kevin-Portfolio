import { ArrowUpRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import Reveal from "./Reveal";

const presentation = [
  { name: "Smart energy.", category: "Systems engineering", description: "Hardware signals into useful decisions. An IoT pipeline for monitoring, anomaly detection, and timely alerts.", focus: "Telemetry / Orchestration / Alerts" },
  { name: "A better first hello.", category: "Workflow automation", description: "Client requests, captured and prioritized. An intake workflow that gives every enquiry a clear next step.", focus: "Intake / Prioritization / Delivery" },
  { name: "Keep in touch.", category: "Applied AI", description: "Turning forgotten relationship notes into a considered daily follow-up digest.", focus: "Context / Synthesis / Follow-up" },
  { name: "Power, understood.", category: "Product design", description: "An energy management interface that connects occupancy signals to facility decisions. First place at the Campus Design-a-thon.", focus: "Research / Interface / Prototype" },
];

export default function Projects() {
  return <section id="projects" className="work-section section-shell">
    <Reveal className="section-heading"><p className="eyebrow">Selected work</p><h2>Complex problems.<br /><span className="muted">Clear outcomes.</span></h2><p className="section-description">A selection of systems, workflows, and interfaces.<br className="desktop-break" /> Built to make the work behind the scenes work better.</p></Reveal>
    <div className="work-list">
      {projects.map((project, i) => <Reveal key={project.id}>
        <Link id={project.id} to={`/projects/${project.slug}`} className="work-row" aria-label={`${presentation[i].name} Read the ${project.title} case study`}>
          <div className="work-meta"><span>{presentation[i].category}</span><span>{project.period}</span></div>
          <div className="work-title"><h3>{presentation[i].name}</h3><span className="work-arrow"><ArrowUpRight weight="light" /></span></div>
          <div className="work-details"><p>{presentation[i].description}</p><span>{presentation[i].focus}</span><span className="work-read">View case study <ArrowUpRight size={16} /></span></div>
        </Link>
      </Reveal>)}
    </div>
  </section>;
}

