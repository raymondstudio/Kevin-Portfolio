export type ProjectDetailSection = {
  title: string;
  body: string;
  bullets?: string[];
};

export type ProjectImageMedia = {
  type: "image";
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
};

export type ProjectVideoMedia = {
  type: "video";
  src: string;
  poster: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
};

export type ProjectMedia = ProjectImageMedia | ProjectVideoMedia;

export type Project = {
  id: string;
  slug: string;
  title: string;
  role: string;
  period: string;
  description: string;
  outcome: string;
  tags: string[];
  image: string;
  label: string;
  summary: string;
  challenge: string;
  approach: string;
  impact: string;
  stack: string[];
  sections: ProjectDetailSection[];
  gallery: {
    intro: string;
    media: ProjectMedia[];
  };
};

export const projects: Project[] = [
  {
    id: "smart-energy-iot-data-aggregator",
    slug: "smart-energy-iot-data-aggregator",
    title: "Smart Energy IoT Data Aggregator",
    role: "Systems Automation Engineer",
    period: "Apr 2026",
    description:
      "I designed a decoupled, three-tier asynchronous automation system in n8n to replace manual monitoring and ingest high-velocity hardware telemetry into structured workflows.",
    outcome:
      "I built sanitization, anomaly detection, and reporting workflows that route alerts through Twilio, WhatsApp, email, and monthly business intelligence summaries.",
    tags: ["n8n", "PostgreSQL", "Docker", "Twilio", "WhatsApp", "SQL"],
    image: "/assets/SMart_Energy_IOT_data_aggregator.png",
    label: "Architecture-first automation",
    summary:
      "A resilient telemetry pipeline that turns noisy hardware events into clean operational signals for monitoring, escalation, and reporting.",
    challenge:
      "Manual checks made it difficult to trust incoming device events, and the alerting process could not scale with more frequent telemetry spikes.",
    approach:
      "I separated capture, processing, and notification into distinct flows, then used sanitation rules and anomaly detection to keep the pipeline predictable under load.",
    impact:
      "The system now sends structured alerts across multiple channels and produces monthly summaries that are easier to review than raw event logs.",
    stack: ["n8n automation", "PostgreSQL storage", "Dockerized services", "Twilio messaging", "WhatsApp alerts", "SQL filtering"],
    sections: [
      {
        title: "What I built",
        body:
          "I built an asynchronous orchestration flow that receives telemetry, normalizes the payload, and routes it into downstream business logic without coupling the intake and notification layers.",
        bullets: ["Separated event capture from alert delivery", "Normalized incoming hardware payloads", "Kept the workflows debuggable with explicit data handoffs"]
      },
      {
        title: "Why it matters",
        body:
          "This reduced manual monitoring friction and gave the operator a repeatable way to understand device health from one place instead of switching between tools.",
        bullets: ["Lower cognitive overhead for monitoring", "More reliable downstream notifications", "Clearer monthly reporting for decision-making"]
      }
    ],
    gallery: {
      intro: "Telemetry, orchestration, and alerting surfaces from the build.",
      media: [
        {
          type: "image",
          src: "/assets/SMart_Energy_IOT_data_aggregator.png",
          alt: "Smart Energy IoT data aggregator dashboard and workflow overview",
          title: "System overview",
          caption: "Telemetry aggregation, anomaly detection, and operational alerting in one system view.",
          width: 1536,
          height: 1024
        }
      ]
    }
  },
  {
    id: "automated-client-onboarding-ai-intake",
    slug: "automated-client-onboarding-ai-intake",
    title: "Automated Client Onboarding & AI Intake System",
    role: "Workflow Automation Engineer",
    period: "Feb 2026",
    description:
      "I architected a decoupled lead ingestion pipeline in n8n that separated webhook capture from scheduled delivery to avoid notification bottlenecks during traffic spikes.",
    outcome:
      "I integrated Google Gemini, Google Sheets, and custom JavaScript branching to score urgency, track state changes, and deliver consolidated HTML digests through Gmail.",
    tags: ["n8n", "Google Gemini", "Google Sheets", "Webhooks", "JavaScript", "Gmail"],
    image: "/assets/Intelligent_Client_Onboarding.png",
    label: "AI-assisted intake",
    summary:
      "A client intake workflow that turns incoming requests into ranked, readable, and actionable intake records.",
    challenge:
      "Inbound requests were arriving faster than the team could manually triage them, which created delays and inconsistent follow-up handling.",
    approach:
      "I split the intake pipeline into webhook capture, AI scoring, state tracking, and batched delivery so each stage could operate independently.",
    impact:
      "The team now receives consolidated digests with urgency context, which makes it easier to prioritize replies and avoid dropped leads.",
    stack: ["n8n orchestration", "Gemini-based scoring", "Google Sheets state tracking", "JavaScript branching", "Webhook intake", "Gmail delivery"],
    sections: [
      {
        title: "What I optimized",
        body:
          "I optimized the workflow for throughput and clarity by making sure capture never blocked on delivery, even during busier traffic windows.",
        bullets: ["Webhook intake remained lightweight", "AI scoring produced useful prioritization signals", "Scheduled delivery prevented notification spam"]
      },
      {
        title: "Operational effect",
        body:
          "The intake stream became easier to audit and much faster to act on because the information landed in a consistent format with clear urgency labels.",
        bullets: ["Faster triage", "Better accountability", "Cleaner handoff to the next stage of work"]
      }
    ],
    gallery: {
      intro: "The intake surface behind capture, scoring, and follow-up delivery.",
      media: [
        {
          type: "image",
          src: "/assets/Intelligent_Client_Onboarding.png",
          alt: "Automated client onboarding and AI intake system interface",
          title: "AI intake system",
          caption: "Webhook capture, urgency scoring, state tracking, and consolidated delivery.",
          width: 1536,
          height: 1024
        }
      ]
    }
  },
  {
    id: "personal-crm-synthesis-engine",
    slug: "personal-crm-synthesis-engine",
    title: "AI-Powered Personal CRM & Synthesis Engine",
    role: "Workflow Automation Engineer",
    period: "Feb 2026",
    description:
      "I built a proactive intelligence layer that queries dormant relationship records and converts unstructured historical notes into actionable follow-up recommendations.",
    outcome:
      "I used schedule triggers, PostgreSQL, and compressed AI JSON outputs to route synthesized insights into a formatted SMTP daily digest without duplicate triggers.",
    tags: ["n8n", "PostgreSQL", "LLM Prompts", "SMTP", "JSON", "State Management"],
    image: "/assets/AI_POWERED_CRM_SYNTHESIS_ENGINE.png",
    label: "Decision support automation",
    summary:
      "A personal CRM engine that surfaces dormant context and turns old notes into structured follow-up opportunities.",
    challenge:
      "Relationship notes were scattered and difficult to act on, so useful context stayed buried in long-form text instead of becoming a decision aid.",
    approach:
      "I scheduled recurring reviews, pulled the records into PostgreSQL, and compressed the output so each digest stayed readable and deduplicated.",
    impact:
      "The result is a daily synthesis layer that helps prioritize follow-up actions without requiring manual note review every time.",
    stack: ["Scheduled triggers", "PostgreSQL records", "LLM prompt synthesis", "SMTP delivery", "JSON compression", "State de-duplication"],
    sections: [
      {
        title: "Core mechanism",
        body:
          "The engine scans dormant relationships, extracts the most useful historical context, and returns a concise action list instead of a noisy note dump.",
        bullets: ["Recurring review cycle", "Structured synthesis output", "Duplicate trigger protection"]
      },
      {
        title: "Why it is useful",
        body:
          "It transforms passive notes into a working system for follow-up planning, which is the difference between storing information and actually using it.",
        bullets: ["Actionable daily digest", "Lower manual recall burden", "Cleaner relationship prioritization"]
      }
    ],
    gallery: {
      intro: "A closer look at the synthesis layer that turns dormant records into action.",
      media: [
        {
          type: "image",
          src: "/assets/AI_POWERED_CRM_SYNTHESIS_ENGINE.png",
          alt: "AI-powered personal CRM synthesis engine interface and workflow",
          title: "Synthesis engine",
          caption: "Structured relationship context compressed into a readable daily action digest.",
          width: 1536,
          height: 1024
        }
      ]
    }
  },
  {
    id: "campus-design-a-thon",
    slug: "campus-design-a-thon",
    title: "Winner, Campus Design-a-thon",
    role: "Lead UI/UX Designer",
    period: "Nov 2025",
    description:
      "I led the design strategy for a smart energy management system that connected occupancy sensors with a mission-control style dashboard for facility managers.",
    outcome:
      "I led the team to a 1st place win by demonstrating a clear loop between physical hardware state, software response, and a highly functional operational interface.",
    tags: ["Figma", "Information Architecture", "Prototyping", "Systems Thinking"],
    image: "/assets/winner_designathon.png",
    label: "Award-winning product design",
    summary:
      "A competition project that translated building intelligence into an operational interface for facility teams.",
    challenge:
      "The concept needed to connect real-world occupancy signals to a screen-based workflow that staff could read quickly under pressure.",
    approach:
      "I structured the user journey, built the screen hierarchy, and aligned the visual system with the operational model so the interface felt trustworthy.",
    impact:
      "The design won 1st place and proved that the product could balance technical complexity with a clear, usable management experience.",
    stack: ["Figma design system", "Information architecture", "Prototype testing", "Flow mapping", "Operational UI", "Systems thinking"],
    sections: [
      {
        title: "Design intent",
        body:
          "I wanted the interface to feel like a command surface: direct, readable, and tightly connected to the state of the physical environment.",
        bullets: ["Strong visual hierarchy", "Operational clarity first", "Hardware-to-software mapping"]
      },
      {
        title: "Result",
        body:
          "The final concept was convincing enough to win the competition and showed that I can handle product design with the same systems mindset I use in automation work.",
        bullets: ["1st place outcome", "Clear facility-manager workflow", "Balanced technical and visual execution"]
      }
    ],
    gallery: {
      intro: "The command surface and information hierarchy behind the winning concept.",
      media: [
        {
          type: "image",
          src: "/assets/winner_designathon.png",
          alt: "Winner Campus Design-a-thon smart energy command center interface",
          title: "Campus command center",
          caption: "A mission-control interface connecting occupancy signals, energy state, and facility action.",
          width: 1536,
          height: 1024
        }
      ]
    }
  }
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}