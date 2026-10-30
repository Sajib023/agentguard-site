"use client"

import React, { useRef, useEffect, useState, useCallback } from "react"
import { IntroAnimation, INTRO_DURATION_MS, HERO_REVEAL_MS } from "@/components/intro-animation"
import { PixelIcon } from "@/components/pixel-icon"
import { LiveAgentFeed, LiveAgentCounter } from "@/components/live-agent-feed"
import { RevealText } from "@/components/reveal-text"
import { StackingAgentCards } from "@/components/stacking-agent-cards"
import { MobileNav } from "@/components/mobile-nav"
import { DevExSection } from "@/components/devex-section"
import { DashboardPreview } from "@/components/dashboard-preview"

// ─── Intersection Observer hook ──────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

// ─── Bento card ──────────────────────────────────────────────────────────────
function BentoCard({ id, children, className = "", delay = 0 }: { id?: string; children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, inView } = useInView(0.1)
  return (
    <div
      ref={ref}
      id={id}
      className={`group relative rounded-2xl border border-black/[0.07] bg-white overflow-hidden transition-all duration-700 hover:border-black/[0.15] hover:bg-[#fafaf8] ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms, border-color 0.3s ease, background-color 0.3s ease`,
      }}
    >
      {/* Hover glow spot */}
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(0,0,0,0.03), transparent 60%)" }}
      />
      {children}
    </div>
  )
}

// ─── Pill tag ─────────────────────────────────────────────────────────────────
function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] tracking-widest font-sans text-black/50 bg-black/[0.04]">
      {children}
    </span>
  )
}

const INSTALL_COMMANDS = {
  linux: "curl -fsSL https://agentguard.sajib.tech/install.sh | bash",
  windows: "irm https://agentguard.sajib.tech/install.ps1 | iex",
} as const

// ─── Main page ────────────────────────────────────────────────────────────────
export default function AgentGuardPublicPage() {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null)
  const [installOs, setInstallOs] = useState<"linux" | "windows">("linux")
  const [heroReady, setHeroReady] = useState(false)
  const [visualReady, setVisualReady] = useState(false)

  const handleIntroDone = useCallback(() => {
    setHeroReady(true)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setVisualReady(true), HERO_REVEAL_MS)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      const ua = window.navigator.userAgent.toLowerCase()
      if (ua.includes("win")) {
        setInstallOs("windows")
      }
    }
  }, [])

  const copyCommand = (cmd: string) => {
    navigator.clipboard.writeText(cmd)
    setCopiedCmd(cmd)
    setTimeout(() => setCopiedCmd(null), 2500)
  }

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
  }

  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased selection:bg-black selection:text-white">

      {/* ── INTRO ANIMATION ───────────────────────────────────────────────── */}
      <IntroAnimation onDone={handleIntroDone} />

      {/* ── STICKY NAV ────────────────────────────────────────────────────── */}
      <MobileNav />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex flex-col justify-end overflow-hidden pb-16 pt-32">

        {/* 3D Iridescent Shield Hero Background Graphic */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src="/images/hero-shield.jpg"
            alt="AgentGuard Iridescent 3D Glass Shield"
            className="w-full h-full object-cover object-center md:object-[center_35%]"
            style={{
              transform: visualReady ? "scale(1.02)" : "scale(0.92)",
              opacity: visualReady ? 0.95 : 0,
              filter: visualReady ? "blur(0px)" : "blur(16px)",
              transition: "transform 2.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.8s ease, filter 1.8s ease",
            }}
          />
        </div>

        {/* Progressive blur + light gradient rising from bottom */}
        <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none" style={{ height: "70%", background: "linear-gradient(to top, #F5F4F0 0%, #F5F4F0 25%, rgba(245,244,240,0.85) 45%, rgba(245,244,240,0.45) 65%, transparent 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none" style={{ height: "25%", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", maskImage: "linear-gradient(to top, black 0%, transparent 100%)", WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none" style={{ height: "45%", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", maskImage: "linear-gradient(to top, black 0%, transparent 100%)", WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)" }} />

        {/* Title + metrics + quick install bar */}
        <div className="relative z-30 flex flex-col px-6 md:px-12 lg:px-20 max-w-5xl">
          {/* Tag pill */}
          <div
            className="mb-6 flex items-center gap-2"
            style={{
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] tracking-widest font-sans font-medium text-emerald-800 bg-emerald-500/10 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              LOCAL-FIRST RUNTIME SECURITY &amp; MCP HUB
            </span>
            <span className="hidden sm:inline-block text-xs text-black/35 font-mono">
              v1.0 · FASTAPI :8907
            </span>
          </div>

          {/* Title */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-[#111] leading-[1.02] tracking-tight mb-8"
            style={{
              fontFamily: '"IBM Plex Sans", sans-serif',
              opacity: heroReady ? 1 : 0,
              filter: heroReady ? "blur(0px)" : "blur(20px)",
              transform: heroReady ? "translateY(0px)" : "translateY(28px)",
              transition: "opacity 1s cubic-bezier(0.16,1,0.3,1), filter 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            Runtime security &amp;<br />governance for<br />autonomous agents.
          </h1>

          <p
            className="text-base sm:text-lg text-black/60 max-w-2xl font-light leading-relaxed mb-8"
            style={{
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translateY(0px)" : "translateY(20px)",
              transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1) 80ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) 80ms",
            }}
          >
            A lightweight local daemon that observes and governs every prompt, tool argument, secret, and loop across OpenCode, Claude Code, Codex CLI, Google Antigravity, OpenClaw, and MCP clients. With 5-tier deterministic-to-neural inspection, Threat-RAG + ColBERT MaxSim, and GraphRAG 3-hop attack lineage.
          </p>

          {/* One-click install command snippet */}
          <div
            className="flex flex-col gap-2.5 mb-10 max-w-xl"
            style={{
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translateY(0px)" : "translateY(20px)",
              transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1) 140ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) 140ms",
            }}
          >
            {/* OS selector tabs */}
            <div className="flex items-center gap-1.5 self-start">
              <button
                type="button"
                onClick={() => setInstallOs("linux")}
                className={`px-3 py-1 rounded-lg text-[11px] font-mono tracking-wider transition-all ${
                  installOs === "linux"
                    ? "bg-[#111] text-white shadow-xs font-medium"
                    : "bg-black/[0.04] text-black/60 hover:text-black hover:bg-black/[0.08]"
                }`}
              >
                Linux / macOS
              </button>
              <button
                type="button"
                onClick={() => setInstallOs("windows")}
                className={`px-3 py-1 rounded-lg text-[11px] font-mono tracking-wider transition-all ${
                  installOs === "windows"
                    ? "bg-[#111] text-white shadow-xs font-medium"
                    : "bg-black/[0.04] text-black/60 hover:text-black hover:bg-black/[0.08]"
                }`}
              >
                Windows (PowerShell)
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex-1 flex items-center justify-between px-4 py-3 rounded-xl bg-white/90 border border-black/10 shadow-sm backdrop-blur-md font-mono text-xs text-[#111] overflow-x-auto min-w-0">
                <span className="text-black/35 select-none mr-2 font-mono shrink-0">
                  {installOs === "windows" ? "PS>" : "$"}
                </span>
                <span className="truncate selection:bg-black selection:text-white">
                  {INSTALL_COMMANDS[installOs]}
                </span>
                <button
                  onClick={() => copyCommand(INSTALL_COMMANDS[installOs])}
                  className="ml-3 px-2.5 py-1 rounded-md text-[10px] tracking-wider font-sans uppercase font-medium bg-black/[0.05] hover:bg-black/[0.1] text-black/70 hover:text-black transition-colors shrink-0"
                >
                  {copiedCmd === INSTALL_COMMANDS[installOs] ? "COPIED" : "COPY"}
                </button>
              </div>
              <a
                href="https://github.com/Sajib023/AgentGuard"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-xl bg-[#111] text-white hover:bg-[#333] transition-colors text-xs font-medium tracking-widest text-center shrink-0 flex items-center justify-center gap-2"
              >
                <span>EXPLORE GITHUB</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
              </a>
            </div>
          </div>

          {/* 4 metrics — staggered after title */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 pt-4 border-t border-black/[0.06]">
            {[
              { value: "5 Tiers", label: "Defense in Depth" },
              { value: "< 2ms", label: "Regex Evaluation" },
              { value: "100%", label: "Local & Private" },
              { value: "3-Hop", label: "GraphRAG Lineage" },
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  opacity: heroReady ? 1 : 0,
                  filter: heroReady ? "blur(0px)" : "blur(14px)",
                  transform: heroReady ? "translateY(0px)" : "translateY(16px)",
                  transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${160 + i * 70}ms, filter 0.8s cubic-bezier(0.16,1,0.3,1) ${160 + i * 70}ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${160 + i * 70}ms`,
                }}
              >
                <div className="text-2xl sm:text-3xl text-[#111] font-light tracking-tight" style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}>{stat.value}</div>
                <div className="text-[11px] text-black/45 tracking-widest uppercase mt-1 font-mono">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SYSTEM ARCHITECTURE (BENTO) ────────────────────────────────────── */}
      <section id="architecture" className="scroll-mt-24 py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <PixelIcon type="platform" size={40} />
            <div className="mt-4"><Tag>ARCHITECTURE</Tag></div>
            <RevealText className="mt-5 text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.05]">
              {"Zero-trust governance\nfor the agentic era."}
            </RevealText>
          </div>

          <div className="grid grid-cols-12 gap-3" onMouseMove={handleMouse}>
            {/* Big feature card — 5-tier firewall overview */}
            <BentoCard id="rag" className="scroll-mt-28 col-span-12 p-8 min-h-[260px] flex flex-col justify-between relative overflow-hidden" delay={0}>
              <img
                src="/images/arc.png"
                alt="System Architecture Caustics"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                style={{ objectPosition: "center 70%" }}
              />
              <div className="absolute inset-0" style={{
                maskImage: "linear-gradient(to bottom, transparent 35%, black 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, transparent 35%, black 100%)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
              }} />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to bottom, transparent 30%, rgba(245,244,240,0.4) 45%, rgba(245,244,240,0.85) 65%, rgb(245,244,240) 100%)",
                }}
              />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-xl border border-black/10 bg-white/70 flex items-center justify-center mb-6 backdrop-blur-md">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <h3 className="text-2xl font-light mb-3">5-Tier Sequential Firewall Pipeline</h3>
                <p className="text-sm text-black/55 leading-relaxed max-w-xl mb-4">
                  Every inbound prompt and tool argument runs sequentially through 21 regex rules, structural and homoglyph heuristics, in-place secret redaction (AWS, GitHub, OpenAI), Threat-RAG + ColBERT MaxSim reranker, and local Llama Guard 3.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-black/[0.04] text-black/60">T1: 21 Regex Rules</span>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-black/[0.04] text-black/60">T2: Base64 Unpacker</span>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-black/[0.04] text-black/60">T3: Secret Redactor</span>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-black/[0.04] text-black/60">T3.5: Threat-RAG &amp; GraphRAG</span>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-black/[0.04] text-black/60">T4: Llama Guard 3</span>
                </div>
              </div>
            </BentoCard>

            {/* Sub-cards */}
            <BentoCard className="col-span-12 md:col-span-4 p-8 min-h-[220px]" delay={80}>
              <div className="w-10 h-10 rounded-xl border border-black/10 flex items-center justify-center mb-5 bg-white/60">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>
              </div>
              <h3 className="text-lg font-light mb-2">GraphRAG Attack Lineage</h3>
              <p className="text-xs text-black/50 leading-relaxed">
                Detects 3-hop credential exfiltration paths across multi-turn sessions (<code className="font-mono text-[11px] text-black/70">AML.T0048</code>) before data hits external sockets.
              </p>
            </BentoCard>

            <BentoCard id="breaker" className="scroll-mt-28 col-span-12 md:col-span-4 p-8 min-h-[220px]" delay={140}>
              <div className="w-10 h-10 rounded-xl border border-black/10 flex items-center justify-center mb-5 bg-white/60">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <h3 className="text-lg font-light mb-2">Circuit Breaker &amp; Loop Guard</h3>
              <p className="text-xs text-black/50 leading-relaxed">
                Enforces hard token, cost, and error ceilings. Intercepts infinite A-B tool cycles and sliding-window entropy collapse with automated SIGTERM termination.
              </p>
            </BentoCard>

            <BentoCard id="mcp" className="scroll-mt-28 col-span-12 md:col-span-4 p-8 min-h-[220px]" delay={200}>
              <div className="w-10 h-10 rounded-xl border border-black/10 flex items-center justify-center mb-5 bg-white/60">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12h8M12 8v8"/></svg>
              </div>
              <h3 className="text-lg font-light mb-2">MCP Governance Hub</h3>
              <p className="text-xs text-black/50 leading-relaxed">
                3 built MCP servers (firewall, breaker, lineage) + 3 external connectors with strict least-privilege role boundaries over stdio, SSE, and JSON-RPC 2.0.
              </p>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* ── FOUR DEFENSE PILLARS (STACKING CARDS) ─────────────────────────── */}
      <section id="firewall" className="scroll-mt-24 py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
            <div>
              <PixelIcon type="agents" size={40} />
              <div className="mt-4"><Tag>FOUR DEFENSE PILLARS</Tag></div>
              <RevealText className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
                {"Defense in depth.\nLocal by design."}
              </RevealText>
            </div>
            <p className="text-sm text-black/50 leading-relaxed max-w-xs">
              Every layer executes on your machine. Deterministic rules, contextual semantic chunking, and local open-weight safety models operate without external API dependencies.
            </p>
          </div>

          <StackingAgentCards />
        </div>
      </section>

      {/* ── HOW IT WORKS (INSPECTION LIFECYCLE) ────────────────────────────── */}
      <section id="workflow" className="scroll-mt-24 py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <PixelIcon type="workflow" size={40} />
            <div className="mt-4"><Tag>INSPECTION PIPELINE</Tag></div>
            <RevealText className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
              {"From prompt to verified verdict\nin four stages."}
            </RevealText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3" onMouseMove={handleMouse}>
            {[
              { n: "01", title: "Intercept", desc: "Hooks observe user prompts, pre-tool arguments, and tool outputs before execution occurs in OpenCode, Claude Code, Codex CLI, Antigravity, or OpenClaw.", delay: 0 },
              { n: "02", title: "Sanitize", desc: "Secrets (AWS, GitHub, PEM keys) are redacted in place. Base64 is recursively unpacked and re-scanned for obfuscated payloads.", delay: 80 },
              { n: "03", title: "Correlate", desc: "Contextual RAG evaluates ColBERT MaxSim against MITRE ATLAS while the Knowledge Graph evaluates 3-hop exfiltration lineage.", delay: 140 },
              { n: "04", title: "Enforce", desc: "The policy voter selects the decisive action: allow, sanitize in-place, hold for operator approval, or immediately block.", delay: 200 },
            ].map((step) => (
              <BentoCard key={step.n} className="relative overflow-hidden flex flex-col justify-between p-7 min-h-[280px]" delay={step.delay}>
                <div>
                  <span className="font-pixel text-[11px] text-black/30 tracking-widest block mb-4">{step.n}</span>
                  <h3 className="text-xl font-light mb-2">{step.title}</h3>
                </div>
                <p className="text-xs text-black/50 leading-relaxed mt-auto pt-6 border-t border-black/[0.04]">
                  {step.desc}
                </p>
              </BentoCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── AMOLED DEVELOPER DASHBOARD SHOWCASE ───────────────────────────── */}
      <section id="dashboard" className="scroll-mt-24 py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
            <div>
              <PixelIcon type="integrations" size={40} />
              <div className="mt-4"><Tag>AMOLED DEVELOPER DASHBOARD</Tag></div>
              <RevealText className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
                {"Live telemetry,\nlineage & approvals."}
              </RevealText>
            </div>
            <p className="text-sm text-black/50 leading-relaxed max-w-sm">
              Shipped as a built-in React app served directly by the core service at <code className="font-mono text-xs bg-black/[0.05] px-1.5 py-0.5 rounded">http://127.0.0.1:8907/</code> with zero cloud dependencies.
            </p>
          </div>

          {/* Interactive AMOLED Dashboard Preview */}
          <DashboardPreview />
        </div>
      </section>

      {/* ── DEVELOPER EXPERIENCE (DEVEX) ──────────────────────────────────── */}
      <DevExSection />

      {/* ── MARQUEE CAPABILITIES ──────────────────────────────────────────── */}
      <section className="py-0 border-t border-black/[0.06] overflow-hidden select-none">
        <div className="flex border-b border-black/[0.06]" style={{ animation: "marqueeLeft 28s linear infinite" }}>
          {[...Array(3)].map((_, rep) => (
            <div key={rep} className="flex shrink-0">
              {["MITRE ATLAS AML.T0048", "OWASP LLM01:2025", "ColBERT Late-Interaction", "Secret Scanner & Redactor", "Llama Guard 3 (Ollama)", "GraphRAG Lineage", "Circuit Breaker", "Cloudflare Quick Tunnel"].map((cap) => (
                <div key={cap} className="flex items-center gap-6 px-10 py-5 border-r border-black/[0.06] shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 shrink-0" />
                  <span className="text-xs font-mono text-black/55 whitespace-nowrap tracking-wide">{cap}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="flex" style={{ animation: "marqueeRight 22s linear infinite" }}>
          {[...Array(3)].map((_, rep) => (
            <div key={rep} className="flex shrink-0">
              {["OpenCode Plugin", "Claude Code Hooks", "Codex CLI Integration", "Antigravity Hooks", "OpenClaw Plugin", "LangGraph Callback Handler", "stdio MCP Transport", "Streamable HTTP JSON-RPC", "Postgres MCP Connector", "GitHub MCP Connector"].map((cap) => (
                <div key={cap} className="flex items-center gap-6 px-10 py-5 border-r border-black/[0.06] shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-black/15 shrink-0" />
                  <span className="text-xs font-mono text-black/40 whitespace-nowrap tracking-wide">{cap}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── LIVE AUDIT FEED ───────────────────────────────────────────────── */}
      <section id="live" className="scroll-mt-24 py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <PixelIcon type="agents" size={40} />
              <div className="mt-4"><Tag>REAL-TIME FIREWALL</Tag></div>
              <RevealText className="mt-5 text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.05]">
                {"Every action evaluated\nin real time."}
              </RevealText>
              <p className="mt-6 text-sm text-black/50 leading-relaxed max-w-sm">
                Live stream of verdicts, in-place secret redactions, ColBERT threat similarity scores, and circuit breaker trip events across all active agent sessions.
              </p>
              <div className="mt-10 flex items-end gap-3">
                <LiveAgentCounter />
                <span className="text-black/35 text-xs mb-2 tracking-wide font-mono uppercase">Interceptions Logged Locally</span>
              </div>
            </div>
            <div className="relative">
              <LiveAgentFeed />
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICKSTART & DEPLOYMENT POSTURE ─────────────────────────────────── */}
      <section id="quickstart" className="scroll-mt-24 py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 flex flex-col items-center">
            <PixelIcon type="pricing" size={40} />
            <div className="mt-4"><Tag>DEPLOYMENT MODES</Tag></div>
            <RevealText className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
              {"Flexible local posture."}
            </RevealText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3" onMouseMove={handleMouse}>
            {[
              {
                name: "LIGHTWEIGHT MODE",
                price: "~80 MB",
                period: "RAM",
                sub: "Zero LLM dependencies required",
                features: ["21 Tier-1 deterministic regex rules", "Base64 & homoglyph heuristics", "In-place secret redaction", "SQLite contextual RAG + GraphRAG", "Circuit breaker & loop shield", "AMOLED developer dashboard"],
                delay: 0,
                cmd: "agentguard serve --no-llm",
              },
              {
                name: "FULL AI MODE (RECOMMENDED)",
                price: "Local",
                period: "Ollama",
                sub: "Hardware-verified neural safety",
                features: ["Everything in Lightweight Mode", "Local Llama Guard 3 (1B quantized)", "Anthropic-style Contextual RAG", "ColBERT Late-Interaction MaxSim", "Cloudflare Quick Tunnel + Auth Code", "OpenCode, Claude, Codex, Antigravity & OpenClaw hooks"],
                highlight: true,
                delay: 80,
                cmd: INSTALL_COMMANDS[installOs],
              },
              {
                name: "TEAM & CLUSTER",
                price: "Custom",
                period: "Infra",
                sub: "For teams & enterprise audits",
                features: ["PostgreSQL pgvector similarity mirror", "Named Cloudflare Tunnel ingress", "Multi-agent session budget persistence", "OWASP & MITRE compliance report exporter", "Centralized SIGTERM kill switch", "Custom security policy corpora"],
                delay: 140,
                cmd: "agentguard mcp --server agentguard-lineage-mcp",
              },
            ].map((plan) => (
              <BentoCard
                key={plan.name}
                className={`p-8 flex flex-col ${plan.highlight ? "border-black/20 bg-[#F0EEE8]" : ""}`}
                delay={plan.delay}
              >
                <div className="mb-6">
                  <div className="font-pixel text-[11px] tracking-widest text-black/50 mb-3">{plan.name}</div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-light">{plan.price}</span>
                    {plan.period && <span className="text-black/40 text-xs font-mono ml-1">{plan.period}</span>}
                  </div>
                  <p className="text-xs text-black/40 tracking-wide mt-1">{plan.sub}</p>
                </div>
                <ul className="space-y-2.5 flex-1 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-xs text-black/60">
                      <div className="w-1 h-1 rounded-full bg-black/30 mt-1.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => copyCommand(plan.cmd)}
                  className={`w-full py-3 rounded-xl text-xs tracking-widest font-mono transition-all duration-200 ${
                    plan.highlight
                      ? "bg-[#111] text-white hover:bg-[#333]"
                      : "border border-black/10 text-black/70 hover:border-black/25 hover:text-black hover:bg-black/[0.04]"
                  }`}
                >
                  {copiedCmd === plan.cmd
                    ? "COPIED COMMAND"
                    : plan.highlight
                    ? `COPY ${installOs === "windows" ? "WINDOWS" : "LINUX"} INSTALL`
                    : "COPY COMMAND"}
                </button>
              </BentoCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="relative py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] overflow-hidden">
        <img
          src="/images/footer.png"
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full object-cover object-bottom pointer-events-none select-none opacity-85"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            maskImage: "linear-gradient(to top, transparent 0%, black 55%)",
            WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 55%)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgb(245,244,240) 0%, rgba(245,244,240,0.92) 20%, rgba(245,244,240,0.55) 38%, transparent 55%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.05] mb-6">
            Guard your AI agents<br />with zero cloud leakage.
          </h2>
          <p className="text-sm text-black/50 leading-relaxed mb-8 max-w-xl mx-auto">
            Install with a single hardware-verified command. Works out of the box with OpenCode, Claude Code, OpenAI Codex CLI, Google Antigravity, OpenClaw, and any Model Context Protocol host across Linux, macOS, and Windows.
          </p>

          <div className="flex flex-col items-center gap-3 max-w-md mx-auto">
            {/* OS selector toggle */}
            <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-black/[0.04] border border-black/[0.06] mb-1">
              <button
                type="button"
                onClick={() => setInstallOs("linux")}
                className={`px-3 py-1 rounded-lg text-[11px] font-mono tracking-wider transition-colors ${
                  installOs === "linux"
                    ? "bg-[#111] text-white font-medium"
                    : "text-black/60 hover:text-black"
                }`}
              >
                Linux / macOS
              </button>
              <button
                type="button"
                onClick={() => setInstallOs("windows")}
                className={`px-3 py-1 rounded-lg text-[11px] font-mono tracking-wider transition-colors ${
                  installOs === "windows"
                    ? "bg-[#111] text-white font-medium"
                    : "text-black/60 hover:text-black"
                }`}
              >
                Windows (PowerShell)
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
              <button
                onClick={() => copyCommand(INSTALL_COMMANDS[installOs])}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#111] text-white text-xs rounded-xl hover:bg-[#333] transition-colors tracking-widest font-mono font-medium"
              >
                {copiedCmd === INSTALL_COMMANDS[installOs]
                  ? "COPIED INSTALL CMD"
                  : `INSTALL FOR ${installOs === "windows" ? "WINDOWS" : "LINUX / MAC"}`}
              </button>
              <a
                href="https://github.com/Sajib023/AgentGuard"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-black/10 bg-white/70 hover:bg-white text-[#111] text-xs font-mono tracking-wider transition-colors text-center"
              >
                VIEW DOCUMENTATION
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="py-12 px-6 md:px-12 lg:px-20 border-t border-black/[0.06] bg-[#F5F4F0]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-2.5">
            <img src="/icon.svg" alt="AgentGuard Logo" className="w-5 h-5 rounded-md" />
            <span className="font-pixel text-xs tracking-[0.25em] text-black/70 font-semibold">AGENTGUARD</span>
          </div>

          {/* Nav sections */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {[
              { label: "Architecture", href: "#architecture" },
              { label: "Firewall",     href: "#firewall" },
              { label: "Workflow",     href: "#workflow" },
              { label: "Dashboard",    href: "#dashboard" },
              { label: "DevEx",        href: "#devex" },
              { label: "Quickstart",   href: "#quickstart" },
            ].map(l => (
              <a key={l.label} href={l.href} className="text-xs text-black/40 hover:text-black transition-colors tracking-widest">{l.label}</a>
            ))}
          </div>

          {/* External links */}
          <div className="flex items-center gap-6 font-mono">
            {[
              { label: "GitHub", href: "https://github.com/Sajib023/AgentGuard" },
              { label: "Docs",   href: "https://github.com/Sajib023/AgentGuard#readme" },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="text-xs text-black/35 hover:text-black transition-colors tracking-wider">{l.label}</a>
            ))}
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-black/[0.04] flex flex-col sm:flex-row items-center justify-between text-xs text-black/30 gap-2">
          <span>© 2026 AgentGuard. Local-first runtime security &amp; MCP Hub for AI agents.</span>
          <span>Open-weight safety · MITRE ATLAS · OWASP LLM</span>
        </div>
      </footer>
    </div>
  )
}
