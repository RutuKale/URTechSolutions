"use client";

import { useState } from "react";
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Database,
  Workflow,
  Smartphone,
  Activity,
  ShieldCheck,
} from "lucide-react";

type PreviewTabId = "erp" | "automation" | "apps";

interface PreviewModule {
  id: PreviewTabId;
  label: string;
  headline: string;
  metricValue: string;
  metricDelta: string;
  metricLabel: string;
  stats: { label: string; value: string }[];
  pipeline: { step: string; status: string }[];
}

const PREVIEW_MODULES: PreviewModule[] = [
  {
    id: "erp",
    label: "ERP Core",
    headline: "Unified Resource & Inventory Hub",
    metricValue: "99.8%",
    metricDelta: "+42% efficiency",
    metricLabel: "Multi-Branch Stock & Billing Accuracy",
    stats: [
      { label: "Active Warehouses", value: "12 Synced" },
      { label: "Auto Invoices", value: "1,480 / mo" },
      { label: "Reconciliation", value: "Real-Time" },
    ],
    pipeline: [
      { step: "Purchase Order & Vendor Sync", status: "Automated" },
      { step: "Live Inventory & Batch Tracking", status: "Synced" },
      { step: "GST Billing & Ledger Export", status: "Verified" },
    ],
  },
  {
    id: "automation",
    label: "Automation",
    headline: "Zero-Spreadsheet Workflow Engine",
    metricValue: "3.4x",
    metricDelta: "-68% manual work",
    metricLabel: "Order-to-Dispatch Processing Speed",
    stats: [
      { label: "Approvals", value: "Instant" },
      { label: "Error Rate", value: "0.02%" },
      { label: "Alerts", value: "WhatsApp + Email" },
    ],
    pipeline: [
      { step: "Lead & Order Intake Capture", status: "Triggered" },
      { step: "Department Task Routing", status: "In Flow" },
      { step: "Client Status Notification", status: "Delivered" },
    ],
  },
  {
    id: "apps",
    label: "Web & Mobile",
    headline: "Cloud Platforms & Client Portals",
    metricValue: "<0.8s",
    metricDelta: "99.99% uptime",
    metricLabel: "Cross-Platform Performance & Reliability",
    stats: [
      { label: "Platforms", value: "Web · iOS · Android" },
      { label: "API Latency", value: "24 ms" },
      { label: "Security", value: "Role-Based" },
    ],
    pipeline: [
      { step: "Responsive Customer Web Portal", status: "Live" },
      { step: "Field Team Mobile Sync", status: "Offline-Ready" },
      { step: "Executive Analytics Dashboard", status: "Streaming" },
    ],
  },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState<PreviewTabId>("erp");
  const current =
    PREVIEW_MODULES.find((item) => item.id === activeTab) ?? PREVIEW_MODULES[0];

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-28"
    >
      {/* Ambient Royal Violet & Copper Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[-10%] h-[460px] w-[460px] rounded-full bg-[#3B1E6D]/35 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-[-6%] h-[440px] w-[440px] rounded-full bg-[#D98A5F]/16 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 circuit-grid-bg opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-7 min-w-0">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#E8A87C]/30 bg-[#181D3D]/80 px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-medium text-[#E8A87C] shadow-[0_0_24px_rgba(217,138,95,0.18)] backdrop-blur-md">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#E8A87C]" />
              <span className="truncate">Custom Software &amp; ERP Solutions</span>
            </div>

            <h1 id="hero-heading" className="text-[2rem] leading-[1.14] font-extrabold tracking-tight text-[#F8F5F1] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              Custom Software Development for{" "}
              <span className="text-copper-gradient">Modern Businesses.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#A6ADC8] sm:text-lg">
              UR Tech Solutions develops custom business software, including{" "}
              <strong className="font-semibold text-[#F8F5F1]">
                ERP software solutions
              </strong>
              , professional{" "}
              <strong className="font-semibold text-[#F8F5F1]">
                website development
              </strong>
              , tailored{" "}
              <strong className="font-semibold text-[#F8F5F1]">
                business process automation systems
              </strong>
              , and{" "}
              <strong className="font-semibold text-[#F8F5F1]">
                web and mobile applications
              </strong>{" "}
              designed to simplify workflows and support business growth.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-copper-gradient px-7 py-3.5 text-base font-bold text-[#0B0E23] shadow-[0_14px_34px_-10px_rgba(217,138,95,0.65)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F5F1]"
              >
                Get a Free Consultation
                <ArrowRight aria-hidden="true" className="h-4 w-4 stroke-[2.4]" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8A87C]/30 bg-[#181D3D]/65 px-7 py-3.5 text-base font-semibold text-[#F8F5F1] backdrop-blur-md transition-all duration-200 hover:border-[#E8A87C]/70 hover:bg-[#181D3D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C]"
              >
                Explore Software Services
              </a>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-5 border-t border-white/10 pt-6 sm:pt-7 sm:max-w-xl">
              <div className="min-w-0">
                <p className="text-lg sm:text-2xl font-bold text-[#F8F5F1]">
                  100%
                </p>
                <p className="mt-0.5 text-[11px] sm:text-sm leading-snug text-[#A6ADC8]">
                  Tailor-Made Code
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-2xl font-bold text-copper-gradient">
                  End-to-End
                </p>
                <p className="mt-0.5 text-[11px] sm:text-sm leading-snug text-[#A6ADC8]">
                  ERP &amp; Automation
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-2xl font-bold text-[#F8F5F1]">
                  24h
                </p>
                <p className="mt-0.5 text-[11px] sm:text-sm leading-snug text-[#A6ADC8]">
                  Proposal Turnaround
                </p>
              </div>
            </div>
          </div>

          {/* Right Layered System Architecture & Growth Showcase */}
          <div className="lg:col-span-6 relative min-w-0">
            <div className="relative mx-auto max-w-[540px] py-2 sm:py-6">
              {/* Open-Canvas Animated SVG Circuit Traces & Copper Wave Backdrop */}
              <svg
                aria-hidden="true"
                viewBox="0 0 560 460"
                className="pointer-events-none absolute inset-0 sm:-inset-6 h-full sm:h-[calc(100%+3rem)] w-full sm:w-[calc(100%+3rem)] opacity-60 sm:opacity-75"
              >
                <defs>
                  <linearGradient
                    id="heroCircuitLine"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3B1E6D" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#D98A5F" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#F5CFB0" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient
                    id="heroWaveMesh"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#D98A5F" stopOpacity="0.05" />
                    <stop offset="50%" stopColor="#E8A87C" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#3B1E6D" stopOpacity="0.1" />
                  </linearGradient>
                </defs>

                {/* Flowing Parametric Copper Wave Ribbons */}
                {[0, 1, 2, 3, 4].map((idx) => (
                  <path
                    key={idx}
                    d={`M -20 ${380 + idx * 8} Q 150 ${310 + idx * 14}, 290 ${365 + idx * 5
                      } T 580 ${315 + idx * 9}`}
                    fill="none"
                    stroke="url(#heroWaveMesh)"
                    strokeWidth={idx === 0 ? "1.6" : "1"}
                  />
                ))}

                {/* Animated Circuit Pathways */}
                <path
                  d="M 28 110 L 95 110 L 125 80 L 195 80"
                  fill="none"
                  stroke="url(#heroCircuitLine)"
                  strokeWidth="1.75"
                  className="animate-dash-flow"
                />
                <circle
                  cx="28"
                  cy="110"
                  r="4"
                  fill="#E8A87C"
                  className="animate-pulse-node"
                />

                <path
                  d="M 525 340 L 455 340 L 425 375 L 340 375"
                  fill="none"
                  stroke="url(#heroCircuitLine)"
                  strokeWidth="1.75"
                  className="animate-dash-flow"
                />
                <circle
                  cx="525"
                  cy="340"
                  r="4"
                  fill="#E8A87C"
                  className="animate-pulse-node"
                />
              </svg>

              {/* Floating Top-Right Growth Badge */}
              <div className="animate-float-slow relative z-20 ml-auto mb-3 sm:mb-[-1.25rem] mr-0 sm:mr-4 w-fit rounded-2xl border border-[#E8A87C]/35 bg-[#181D3D]/95 px-3.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.75)] backdrop-blur-xl">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-copper-gradient text-[#0B0E23] shadow-[0_0_16px_rgba(217,138,95,0.45)]">
                    <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.5]" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#A6ADC8]">
                      Operational efficiency
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#F8F5F1]">
                      Built for <span className="text-copper-gradient">Scale</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Main Glassmorphic Architecture Hub */}
              <div className="relative z-10 rounded-2xl sm:rounded-3xl border border-[#E8A87C]/25 bg-gradient-to-br from-[#181D3D]/92 via-[#111633]/95 to-[#0B0E23]/95 p-4 sm:p-6 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85),0_0_45px_-18px_rgba(59,30,109,0.7)] backdrop-blur-xl">
                {/* Window Chrome + Interactive Module Switcher */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-white/10 pb-3.5 sm:pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D98A5F]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E8A87C]/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#A6ADC8]/35" />
                    <span className="ml-2 font-mono text-[11px] text-[#A6ADC8]">
                      Illustrative system demo
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="System preview modules"
                    className="grid grid-cols-3 sm:flex items-center gap-1 rounded-xl bg-[#0B0E23]/90 p-1 border border-white/10 w-full sm:w-auto"
                  >
                    {PREVIEW_MODULES.map((mod) => {
                      const active = mod.id === activeTab;
                      return (
                        <button
                          key={mod.id}
                          role="tab"
                          aria-selected={active}
                          type="button"
                          onClick={() => setActiveTab(mod.id)}
                          className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 rounded-lg px-2 sm:px-2.5 py-1.5 sm:py-1 text-[11px] sm:text-xs font-semibold transition-all whitespace-nowrap ${active
                              ? "bg-copper-gradient text-[#0B0E23] shadow-sm"
                              : "text-[#A6ADC8] hover:text-[#F8F5F1]"
                            }`}
                        >
                          {mod.id === "erp" && <Database className="h-3 w-3 shrink-0" />}
                          {mod.id === "automation" && (
                            <Workflow className="h-3 w-3 shrink-0" />
                          )}
                          {mod.id === "apps" && (
                            <Smartphone className="h-3 w-3 shrink-0" />
                          )}
                          <span>{mod.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Module Header + Growth Trajectory Sparkline */}
                <div className="mt-5 grid gap-4 sm:grid-cols-12 items-center rounded-2xl border border-white/10 bg-[#0B0E23]/75 p-4">
                  <div className="sm:col-span-7">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#E8A87C]">
                      {current.headline}
                    </p>
                    <div className="mt-1.5 flex items-baseline gap-2.5">
                      <span className="text-3xl font-extrabold text-[#F8F5F1]">
                        {current.metricValue}
                      </span>
                      <span className="rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                        {current.metricDelta}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#A6ADC8]">
                      {current.metricLabel}
                    </p>
                  </div>

                  {/* Upward Copper Trajectory Curve SVG */}
                  <div className="sm:col-span-5">
                    <svg
                      viewBox="0 0 180 76"
                      className="w-full h-16 overflow-visible"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient
                          id="sparkArea"
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#E8A87C"
                            stopOpacity="0.38"
                          />
                          <stop
                            offset="100%"
                            stopColor="#E8A87C"
                            stopOpacity="0"
                          />
                        </linearGradient>
                        <linearGradient
                          id="sparkStroke"
                          x1="0%"
                          y1="100%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#D98A5F" />
                          <stop offset="100%" stopColor="#F5CFB0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 6 62 C 38 58, 52 44, 82 40 C 110 36, 128 22, 166 10 L 166 72 L 6 72 Z"
                        fill="url(#sparkArea)"
                      />
                      <path
                        d="M 6 62 C 38 58, 52 44, 82 40 C 110 36, 128 22, 166 10"
                        fill="none"
                        stroke="url(#sparkStroke)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      {/* Upward Growth Arrow Tip */}
                      <polygon points="172,7 160,8 166,18" fill="#F5CFB0" />
                      <circle
                        cx="82"
                        cy="40"
                        r="3.5"
                        fill="#0B0E23"
                        stroke="#E8A87C"
                        strokeWidth="2"
                      />
                      <circle
                        cx="166"
                        cy="10"
                        r="4"
                        fill="#E8A87C"
                        className="animate-pulse-node"
                      />
                    </svg>
                  </div>
                </div>

                {/* 3 Quick Live Metrics */}
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {current.stats.map((stat, idx) => (
                    <div
                      key={stat.label}
                      className={`rounded-xl border border-white/8 bg-[#181D3D]/55 px-3 py-2.5 ${idx === 0 ? "col-span-2 sm:col-span-1" : ""
                        }`}
                    >
                      <p className="text-[11px] text-[#A6ADC8] truncate">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#F8F5F1]">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Connected System Pipeline */}
                <div className="mt-4 space-y-2">
                  {current.pipeline.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-center justify-between gap-2 sm:gap-3 rounded-xl border border-white/8 bg-[#0B0E23]/60 px-3 sm:px-3.5 py-2.5 text-xs"
                    >
                      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E8A87C]" />
                        <span className="truncate font-medium text-[#F8F5F1]">
                          {item.step}
                        </span>
                      </div>
                      <span className="shrink-0 rounded-md bg-[#181D3D] px-2 py-0.5 font-mono text-[10px] text-[#E8A87C] border border-[#E8A87C]/20">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Bottom-Left Trust Pill */}
              <div className="relative z-20 mt-3 sm:mt-[-1rem] mx-auto sm:mx-0 sm:ml-4 w-full sm:w-fit rounded-2xl border border-white/15 bg-[#0B0E23]/95 px-3.5 sm:px-4 py-2.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1.5 text-[11px] sm:text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-300 font-medium">
                    <Activity className="h-3.5 w-3.5 shrink-0" />
                    <span>Zero Template Bloat</span>
                  </div>
                  <span className="hidden sm:inline text-white/20">|</span>
                  <div className="flex items-center gap-1.5 text-[#E8A87C] font-medium">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    <span>Full Code Ownership</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
