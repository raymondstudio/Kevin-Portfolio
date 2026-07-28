import { 
  Cpu, 
  Database, 
  GitBranch, 
  Sparkle, 
  Radio, 
  TerminalWindow, 
  Broadcast, 
  Trophy, 
  CheckCircle, 
  ArrowRight, 
  Gauge, 
  ChatCircleDots, 
  EnvelopeSimple, 
  CalendarCheck 
} from "@phosphor-icons/react";

interface ProjectBannerProps {
  slug: string;
  title: string;
  compact?: boolean;
}

export default function ProjectBanner({ slug, title, compact = false }: ProjectBannerProps) {
  // 1. SMART ENERGY IOT DATA AGGREGATOR
  if (slug === "smart-energy-iot-data-aggregator") {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-void via-charcoal to-surface p-6 md:p-8 border border-white/10 shadow-luxe flex flex-col justify-between ${compact ? "min-h-[22rem]" : "min-h-[28rem]"}`}>
        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-cyber-cyan/15 blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-gold/15 blur-[80px] pointer-events-none" />
        
        {/* Top Header Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 rounded-full bg-cyber-emerald animate-pulse" />
            <span className="font-technical text-[11px] tracking-[0.2em] text-cyber-cyan uppercase">
              TELEMETRY PIPELINE // ASYNC TIER-3
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 font-technical text-[10px] text-ink/70">
            <Radio size={14} className="text-gold animate-pulse" />
            <span>1,420 EV/SEC</span>
          </div>
        </div>

        {/* Core Architecture Visualizer */}
        <div className="relative z-10 my-auto py-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Stage 1: Hardware Telemetry */}
          <div className="rounded-xl border border-white/15 bg-black/50 p-4 backdrop-blur-md relative group hover:border-cyber-cyan/50 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="font-technical text-[10px] text-muted uppercase">STAGE 01</span>
              <Broadcast size={18} className="text-cyber-cyan" />
            </div>
            <p className="font-serifDisplay text-sm text-white font-semibold">IoT Sensor Ingestion</p>
            <p className="font-technical text-[11px] text-ink/60 mt-1">High-velocity hardware events</p>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 font-technical text-[10px] text-cyber-cyan">
              <span>240.4V • 14.2A</span>
              <span className="text-cyber-emerald">● ACTIVE</span>
            </div>
          </div>

          {/* Connection Arrow 1 */}
          <div className="hidden md:flex justify-center text-gold/60">
            <div className="flex items-center gap-1 font-technical text-[10px] tracking-widest text-gold bg-gold/10 border border-gold/30 px-2.5 py-1 rounded-full">
              <span>n8n SYNC</span>
              <ArrowRight size={12} />
            </div>
          </div>

          {/* Stage 2: n8n Automation Engine */}
          <div className="rounded-xl border border-gold/50 bg-gradient-to-b from-surface to-black/80 p-4 backdrop-blur-md relative shadow-glow-lg">
            <div className="absolute -top-2 -right-2 bg-gold text-black font-technical text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              CORE ENGINE
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-technical text-[10px] text-gold uppercase">STAGE 02</span>
              <Cpu size={18} className="text-gold" />
            </div>
            <p className="font-serifDisplay text-sm text-white font-semibold">n8n Orchestration</p>
            <p className="font-technical text-[11px] text-ink/60 mt-1">Sanitization & Anomaly Rules</p>
            <div className="mt-3 grid grid-cols-2 gap-1 border-t border-white/10 pt-2 font-technical text-[10px] text-ink/80">
              <span className="bg-white/5 px-1.5 py-0.5 rounded text-center">Sanitized: 100%</span>
              <span className="bg-cyber-emerald/10 text-cyber-emerald px-1.5 py-0.5 rounded text-center">Zero Loss</span>
            </div>
          </div>
        </div>

        {/* Bottom Output Tier */}
        <div className="relative z-10 rounded-xl border border-white/10 bg-black/40 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Database size={16} className="text-gold" />
            <span className="font-technical text-[11px] text-white">PostgreSQL Storage + BI Summaries</span>
          </div>
          <div className="flex items-center gap-2 font-technical text-[10px]">
            <span className="rounded-full bg-cyber-emerald/20 border border-cyber-emerald/40 text-cyber-emerald px-2 py-0.5">Twilio SMS</span>
            <span className="rounded-full bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan px-2 py-0.5">WhatsApp Alerts</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. AUTOMATED CLIENT ONBOARDING & AI INTAKE SYSTEM
  if (slug === "automated-client-onboarding-ai-intake") {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-void via-charcoal to-surface p-6 md:p-8 border border-white/10 shadow-luxe flex flex-col justify-between ${compact ? "min-h-[22rem]" : "min-h-[28rem]"}`}>
        {/* Ambient Glows */}
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-gold/15 blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-cyber-emerald/15 blur-[80px] pointer-events-none" />
        
        {/* Top Header Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 rounded-full bg-gold animate-pulse" />
            <span className="font-technical text-[11px] tracking-[0.2em] text-gold uppercase">
              AI INTAKE ENGINE // GEMINI 1.5 PRO
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 font-technical text-[10px] text-gold">
            <Sparkle size={14} />
            <span>NEURAL SCORING ACTIVE</span>
          </div>
        </div>

        {/* Architecture Visualizer */}
        <div className="relative z-10 my-auto py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Webhook Intake Box */}
          <div className="md:col-span-4 rounded-xl border border-white/15 bg-black/50 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <span className="font-technical text-[10px] text-muted">WEBHOOK CAPTURE</span>
              <TerminalWindow size={16} className="text-cyber-cyan" />
            </div>
            <p className="font-serifDisplay text-sm text-white font-semibold">Async Lead Buffer</p>
            <p className="font-technical text-[11px] text-ink/60 mt-1">Decoupled traffic spikes</p>
            <div className="mt-3 flex items-center gap-1.5 font-technical text-[10px] text-cyber-emerald">
              <CheckCircle size={14} />
              <span>0ms Blocking Delay</span>
            </div>
          </div>

          {/* AI Scoring Box */}
          <div className="md:col-span-8 rounded-xl border border-gold/40 bg-black/70 p-4 backdrop-blur-md relative shadow-glow">
            <div className="flex items-center justify-between mb-2 border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Sparkle size={16} className="text-gold" />
                <span className="font-technical text-xs font-semibold text-white">Gemini Urgency Evaluation</span>
              </div>
              <span className="font-technical text-[10px] bg-cyber-emerald/20 text-cyber-emerald border border-cyber-emerald/40 px-2 py-0.5 rounded">
                SCORE: 96 / HIGH
              </span>
            </div>
            <div className="font-technical text-[11px] text-ink/80 font-mono space-y-1">
              <div className="text-muted">// Real-time AI classification payload</div>
              <div><span className="text-gold">&quot;client&quot;</span>: <span className="text-cyber-cyan">&quot;Enterprise Automation Lead&quot;</span>,</div>
              <div><span className="text-gold">&quot;urgency_tier&quot;</span>: <span className="text-cyber-emerald">&quot;IMMEDIATE_ACTION&quot;</span>,</div>
              <div><span className="text-gold">&quot;recommended_route&quot;</span>: <span className="text-white">&quot;Senior Engineering Team&quot;</span></div>
            </div>
          </div>
        </div>

        {/* Bottom Output Tier */}
        <div className="relative z-10 rounded-xl border border-white/10 bg-black/40 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <GitBranch size={16} className="text-cyber-cyan" />
            <span className="font-technical text-[11px] text-white">Google Sheets State Tracking + Custom JS Branching</span>
          </div>
          <div className="flex items-center gap-1.5 font-technical text-[10px] text-gold bg-gold/10 border border-gold/30 px-3 py-1 rounded-full">
            <EnvelopeSimple size={14} />
            <span>Gmail Consolidated Digest</span>
          </div>
        </div>
      </div>
    );
  }

  // 3. AI-POWERED PERSONAL CRM & SYNTHESIS ENGINE
  if (slug === "personal-crm-synthesis-engine") {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-void via-charcoal to-surface p-6 md:p-8 border border-white/10 shadow-luxe flex flex-col justify-between ${compact ? "min-h-[22rem]" : "min-h-[28rem]"}`}>
        {/* Ambient Glows */}
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyber-cyan/15 blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gold/15 blur-[80px] pointer-events-none" />
        
        {/* Top Header Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 rounded-full bg-cyber-cyan animate-pulse" />
            <span className="font-technical text-[11px] tracking-[0.2em] text-cyber-cyan uppercase">
              PROACTIVE INTELLIGENCE // CRM SYNTHESIS
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 font-technical text-[10px] text-ink/70">
            <CalendarCheck size={14} className="text-cyber-emerald" />
            <span>SCHEDULED CRON TRIGGER</span>
          </div>
        </div>

        {/* Core Architecture Visualizer */}
        <div className="relative z-10 my-auto py-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Stage 1: Dormant Scan */}
          <div className="rounded-xl border border-white/15 bg-black/50 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <span className="font-technical text-[10px] text-muted uppercase">STAGE 01</span>
              <Database size={18} className="text-gold" />
            </div>
            <p className="font-serifDisplay text-sm text-white font-semibold">Dormant Record Scan</p>
            <p className="font-technical text-[11px] text-ink/60 mt-1">PostgreSQL relational queries</p>
            <div className="mt-3 flex items-center gap-2 font-technical text-[10px] text-cyber-cyan">
              <span>Unstructured notes parsed</span>
            </div>
          </div>

          {/* Stage 2: Synthesis Engine */}
          <div className="rounded-xl border border-cyber-cyan/50 bg-gradient-to-b from-surface to-black/80 p-4 backdrop-blur-md relative shadow-glow-cyan">
            <div className="absolute -top-2 -right-2 bg-cyber-cyan text-black font-technical text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              AI SYNTHESIS
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-technical text-[10px] text-cyber-cyan uppercase">STAGE 02</span>
              <Sparkle size={18} className="text-cyber-cyan" />
            </div>
            <p className="font-serifDisplay text-sm text-white font-semibold">JSON Output Compression</p>
            <p className="font-technical text-[11px] text-ink/60 mt-1">Context deduplication layer</p>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 font-technical text-[10px] text-cyber-emerald">
              <span>State Verified</span>
              <span>No Dupes</span>
            </div>
          </div>

          {/* Stage 3: Daily Action List */}
          <div className="rounded-xl border border-white/15 bg-black/50 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <span className="font-technical text-[10px] text-muted uppercase">STAGE 03</span>
              <EnvelopeSimple size={18} className="text-gold" />
            </div>
            <p className="font-serifDisplay text-sm text-white font-semibold">SMTP Action Digest</p>
            <p className="font-technical text-[11px] text-ink/60 mt-1">Consolidated morning brief</p>
            <div className="mt-3 flex items-center gap-1.5 font-technical text-[10px] text-gold">
              <CheckCircle size={14} />
              <span>3 High-Priority Follow-ups</span>
            </div>
          </div>
        </div>

        {/* Bottom Output Tier */}
        <div className="relative z-10 rounded-xl border border-white/10 bg-black/40 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ChatCircleDots size={16} className="text-gold" />
            <span className="font-technical text-[11px] text-white">Transforms passive historical notes into structured decision support</span>
          </div>
          <span className="font-technical text-[10px] text-muted">ZERO MANUAL OVERHEAD</span>
        </div>
      </div>
    );
  }

  // 4. WINNER, CAMPUS DESIGN-A-THON
  if (slug === "campus-design-a-thon") {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-void via-charcoal to-surface p-6 md:p-8 border border-gold/30 shadow-luxe flex flex-col justify-between ${compact ? "min-h-[22rem]" : "min-h-[28rem]"}`}>
        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-gold/25 blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-cyber-emerald/20 blur-[80px] pointer-events-none" />
        
        {/* Top Header Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Trophy size={18} className="text-gold animate-bounce" />
            <span className="font-technical text-[11px] tracking-[0.2em] text-gold font-bold uppercase">
              1ST PLACE WINNER // SMART ENERGY COMMAND SURFACE
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 font-technical text-[10px] text-gold font-semibold">
            <span>AWARD-WINNING UX</span>
          </div>
        </div>

        {/* Mission Control Command Surface Visualizer */}
        <div className="relative z-10 my-auto py-5 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <div>
              <p className="font-serifDisplay text-2xl md:text-3xl font-bold text-white leading-tight">
                Operational Facility UI &amp; Sensor Mapping
              </p>
              <p className="font-technical text-xs text-ink/75 mt-2 leading-relaxed">
                Bridged physical building occupancy sensors with a mission-control interface designed for rapid facility manager decisions under high-load scenarios.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-white/5 border border-white/15 px-3 py-1 font-technical text-[10px] text-ink/80">Figma Design System</span>
              <span className="rounded-full bg-white/5 border border-white/15 px-3 py-1 font-technical text-[10px] text-ink/80">Information Architecture</span>
              <span className="rounded-full bg-white/5 border border-white/15 px-3 py-1 font-technical text-[10px] text-ink/80">Systems Thinking</span>
            </div>
          </div>

          {/* Simulated Command Dashboard Box */}
          <div className="rounded-2xl border border-gold/40 bg-black/80 p-5 backdrop-blur-xl relative shadow-glow">
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
              <span className="font-technical text-xs text-white font-semibold flex items-center gap-2">
                <Gauge size={16} className="text-cyber-cyan" />
                CAMPUS GRID TELEMETRY
              </span>
              <span className="font-technical text-[10px] bg-cyber-emerald/20 text-cyber-emerald border border-cyber-emerald/40 px-2 py-0.5 rounded">
                EFFICIENCY: 98.4%
              </span>
            </div>
            <div className="space-y-3 font-technical text-xs">
              <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-lg border border-white/5">
                <span className="text-ink/80">Zone A: Academic Block</span>
                <span className="text-cyber-cyan font-mono">24.2°C • 140 OCCUPANTS</span>
              </div>
              <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-lg border border-white/5">
                <span className="text-ink/80">Zone B: Research Labs</span>
                <span className="text-cyber-emerald font-mono">ECO-MODE ACTIVE</span>
              </div>
              <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-lg border border-white/5">
                <span className="text-ink/80">Zone C: Data Center</span>
                <span className="text-gold font-mono">OPTIMAL LOAD (42kW)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Output Tier */}
        <div className="relative z-10 rounded-xl border border-white/10 bg-black/40 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <span className="font-technical text-[11px] text-white">Demonstrates product design depth with the same systems mindset used in backend automation.</span>
          <span className="font-technical text-[10px] text-gold font-semibold">PAN-ATLANTIC UNIVERSITY</span>
        </div>
      </div>
    );
  }

  // 5. DEFAULT ARCHITECTURE SHOWCASE (Fallback for any custom projects)
  return (
    <div className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-void via-charcoal to-surface p-6 md:p-8 border border-white/10 shadow-luxe flex flex-col justify-between ${compact ? "min-h-[22rem]" : "min-h-[28rem]"}`}>
      <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-gold/15 blur-[70px] pointer-events-none" />
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
        <span className="font-technical text-[11px] tracking-[0.2em] text-gold uppercase">
          SYSTEM ARCHITECTURE // {title}
        </span>
        <span className="flex h-2.5 w-2.5 rounded-full bg-cyber-emerald animate-pulse" />
      </div>
      <div className="relative z-10 my-auto py-8 text-center max-w-xl mx-auto space-y-4">
        <Cpu size={48} className="text-gold mx-auto animate-float" />
        <h3 className="font-serifDisplay text-2xl text-white font-bold">{title}</h3>
        <p className="font-technical text-sm text-ink/75">
          Decoupled system architecture designed for reliability, automated data handoffs, and operational clarity.
        </p>
      </div>
      <div className="relative z-10 rounded-xl border border-white/10 bg-black/40 p-3 font-technical text-[11px] text-muted text-center">
        AUTOMATION ENGINEERING • ASYNCHRONOUS PIPELINES • CLOUD SOLUTIONS
      </div>
    </div>
  );
}
