"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Cpu,
  TrendingUp,
  ArrowRight,
  Check,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface SolutionCase {
  id: string;
  tabLabel: string;
  category: string;
  problemTitle: string;
  problemDetail: string;
  solutionTitle: string;
  solutionDetail: string;
  architectureTags: string[];
  impactMetrics: { value: string; label: string }[];
}

const SOLUTION_CASES: SolutionCase[] = [
  {
    id: "erp-unification",
    tabLabel: "Fragmented Spreadsheets",
    category: "Custom ERP Platform",
    problemTitle: "Disconnected Excel Sheets & Delayed Inventory Visibility",
    problemDetail:
      "Multi-branch operations relied on manual spreadsheet updates across sales, warehouse, and accounts—causing stock mismatches, duplicate invoicing, and hours of end-of-day reconciliation.",
    solutionTitle: "Unified Cloud ERP Dashboard With Automated Ledger Sync",
    solutionDetail:
      "Engineered a role-based ERP centralizing purchase orders, live stock movement, barcode-ready dispatch, and automated billing into a single source of truth.",
    architectureTags: [
      "Role-Based Access",
      "Real-Time Stock Ledger",
      "Automated Invoicing",
      "Audit Trail",
    ],
    impactMetrics: [
      { value: "78%", label: "Faster EOD reconciliation" },
      { value: "Zero", label: "Duplicate invoice errors" },
      { value: "100%", label: "Live multi-branch visibility" },
    ],
  },
  {
    id: "order-automation",
    tabLabel: "Manual Order Tracking",
    category: "Business Automation System",
    problemTitle: "Order Status Lost Across WhatsApp Chats & Paper Slips",
    problemDetail:
      "Customer orders and field updates lived in scattered chat threads and phone calls, leaving managers blind to production bottlenecks and delivery delays.",
    solutionTitle: "Automated Order Pipeline & Instant Status Notifications",
    solutionDetail:
      "Built a custom workflow engine tracking every order from intake through fulfillment, paired with automated customer notifications and live SLA alerts.",
    architectureTags: [
      "Workflow Automation",
      "Stage-Gate Tracking",
      "WhatsApp/Email Alerts",
      "Manager Analytics",
    ],
    impactMetrics: [
      { value: "3.4x", label: "Order throughput capacity" },
      { value: "-64%", label: "Status inquiry calls" },
      { value: "99.2%", label: "On-time dispatch tracking" },
    ],
  },
  {
    id: "modern-web-portal",
    tabLabel: "Outdated Web Presence",
    category: "Web Platform & Portal",
    problemTitle: "Slow Legacy Website Failing to Convert B2B & Retail Leads",
    problemDetail:
      "A dated static site lacked mobile responsiveness, clear service journeys, and self-service inquiry capture—losing high-intent prospects to modern competitors.",
    solutionTitle: "High-Speed Web Application & Client Inquiry Portal",
    solutionDetail:
      "Delivered a Next.js web platform featuring interactive product calculators, structured lead routing into cloud storage, and sub-second page transitions.",
    architectureTags: [
      "Next.js App Router",
      "Cloud Lead Capture",
      "Mobile-First UI",
      "Technical SEO",
    ],
    impactMetrics: [
      { value: "<0.9s", label: "First contentful load" },
      { value: "+145%", label: "Qualified lead inquiries" },
      { value: "24/7", label: "Automated lead routing" },
    ],
  },
];

export default function Solutions() {
  const [activeId, setActiveId] = useState<string>(SOLUTION_CASES[0].id);
  const current =
    SOLUTION_CASES.find((item) => item.id === activeId) ?? SOLUTION_CASES[0];

  return (
    <section id="solutions" className="relative overflow-hidden py-14 sm:py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#3B1E6D]/30 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A87C]">
                Real-World Problem Solving
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl">
                From Operational Friction to{" "}
                <span className="text-copper-gradient">Measurable Impact</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#A6ADC8]">
              Select a common business bottleneck below to explore how our custom
              architecture transforms manual friction into automated growth.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Scenario Tabs */}
        <ScrollReveal delayMs={100}>
          <div
            role="tablist"
            aria-label="Business problem scenarios"
            className="mt-8 sm:mt-10 grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3"
          >
            {SOLUTION_CASES.map((item) => {
              const selected = item.id === current.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full sm:w-auto text-center rounded-xl px-4 sm:px-5 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C] ${
                    selected
                      ? "bg-copper-gradient text-[#0B0E23] shadow-[0_10px_28px_-8px_rgba(217,138,95,0.6)]"
                      : "border border-white/10 bg-[#181D3D]/70 text-[#A6ADC8] hover:border-[#E8A87C]/40 hover:text-[#F8F5F1]"
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Problem -> Solution -> Impact Interactive Panel */}
        <ScrollReveal delayMs={160}>
          <div className="mt-6 sm:mt-8 grid gap-5 sm:gap-6 lg:grid-cols-3">
            {/* 1. Problem */}
            <div className="glass-card rounded-2xl p-5 sm:p-7 flex flex-col justify-between border-l-2 border-l-rose-400/70">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-3 py-1 font-mono text-xs font-semibold text-rose-300 border border-rose-400/20">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    01. The Problem
                  </span>
                  <span className="font-mono text-[11px] text-[#A6ADC8]">
                    {current.category}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#F8F5F1]">
                  {current.problemTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A6ADC8]">
                  {current.problemDetail}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs font-mono text-[#A6ADC8]/80">
                <span>Manual Bottleneck</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#E8A87C]" />
                <span className="text-[#E8A87C]">System Redesign</span>
              </div>
            </div>

            {/* 2. Solution */}
            <div className="glass-card rounded-2xl p-5 sm:p-7 flex flex-col justify-between border-l-2 border-l-[#E8A87C]">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D98A5F]/15 px-3 py-1 font-mono text-xs font-semibold text-[#E8A87C] border border-[#E8A87C]/30">
                  <Cpu className="h-3.5 w-3.5" />
                  02. Engineered Solution
                </span>

                <h3 className="mt-5 text-xl font-bold text-[#F8F5F1]">
                  {current.solutionTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A6ADC8]">
                  {current.solutionDetail}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {current.architectureTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0B0E23]/80 px-2.5 py-1 text-xs font-medium text-[#F8F5F1]/90 border border-white/10"
                  >
                    <Check className="h-3 w-3 text-[#E8A87C]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* 3. Impact */}
            <div className="glass-card rounded-2xl p-5 sm:p-7 flex flex-col justify-between bg-gradient-to-br from-[#181D3D]/90 via-[#181D3D]/80 to-[#3B1E6D]/35">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300 border border-emerald-400/20">
                  <TrendingUp className="h-3.5 w-3.5" />
                  03. Business Impact
                </span>

                <div className="mt-5 space-y-3 sm:space-y-4">
                  {current.impactMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl bg-[#0B0E23]/75 px-3.5 sm:px-4 py-3 border border-[#E8A87C]/15 flex items-baseline justify-between gap-2 sm:gap-4"
                    >
                      <span className="text-xl sm:text-2xl font-extrabold text-copper-gradient shrink-0">
                        {metric.value}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#F8F5F1]/90 text-right">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#contact"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8A87C]/35 bg-[#0B0E23]/70 px-4 py-2.5 text-sm font-semibold text-[#E8A87C] transition-all hover:bg-copper-gradient hover:text-[#0B0E23]"
              >
                Solve a Similar Challenge
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
