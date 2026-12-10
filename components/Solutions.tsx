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
    category: "Custom ERP Software",
    problemTitle: "Disconnected Spreadsheets & Inventory Management Challenges",
    problemDetail:
      "Businesses relying on disconnected spreadsheets for sales, warehouse inventory and accounting can face stock mismatches, duplicate invoices and time-consuming reconciliation across branches.",
    solutionTitle: "Custom Cloud ERP & Inventory Management Software",
    solutionDetail:
      "A custom ERP system can centralize purchase orders, real-time inventory tracking, barcode-ready dispatch and automated billing in one role-based business management platform.",
    architectureTags: [
      "Role-Based Access",
      "Real-Time Stock Ledger",
      "Automated Invoicing",
      "Audit Trail",
    ],
    impactMetrics: [
      { value: "Faster", label: "End-of-day reconciliation" },
      { value: "Fewer", label: "Duplicate invoice errors" },
      { value: "Unified", label: "Multi-branch stock visibility" },
    ],
  },
  {
    id: "order-automation",
    tabLabel: "Manual Order Tracking",
    category: "Business Automation System",
    problemTitle: "Manual Order Tracking Across WhatsApp & Paper Records",
    problemDetail:
      "Scattered customer orders, chat messages and phone updates can make it difficult to track production bottlenecks, order status and delivery delays.",
    solutionTitle: "Business Process Automation & Order Management Software",
    solutionDetail:
      "Custom workflow automation software can connect order intake, fulfillment and dispatch with automated WhatsApp and email notifications, customer status updates and SLA alerts.",
    architectureTags: [
      "Workflow Automation",
      "Stage-Gate Tracking",
      "WhatsApp/Email Alerts",
      "Manager Analytics",
    ],
    impactMetrics: [
      { value: "Faster", label: "Order processing" },
      { value: "Fewer", label: "Manual status inquiries" },
      { value: "Live", label: "Dispatch status tracking" },
    ],
  },
  {
    id: "modern-web-portal",
    tabLabel: "Outdated Web Presence",
    category: "Web Platform & Portal",
    problemTitle: "Outdated Business Website & Limited Lead Generation",
    problemDetail:
      "An outdated website with poor mobile responsiveness, unclear service information and limited inquiry options can make it harder to attract B2B and retail customers.",
    solutionTitle: "SEO-Friendly Website Development & Client Portal",
    solutionDetail:
      "A responsive Next.js website and custom web application can combine technical SEO, interactive product calculators, cloud-based lead capture and performance optimization to support customer acquisition.",
    architectureTags: [
      "Next.js App Router",
      "Cloud Lead Capture",
      "Mobile-First UI",
      "Technical SEO",
    ],
    impactMetrics: [
      { value: "Faster", label: "Website loading experience" },
      { value: "Better", label: "Lead capture opportunities" },
      { value: "Auto", label: "Lead routing workflows" },
    ],
  },
];

export default function Solutions() {
  const [activeId, setActiveId] = useState<string>(SOLUTION_CASES[0].id);
  const current =
    SOLUTION_CASES.find((item) => item.id === activeId) ?? SOLUTION_CASES[0];

  return (
    <section id="solutions" aria-labelledby="solutions-heading" className="relative overflow-hidden py-14 sm:py-20 lg:py-28">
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
              <h2 id="solutions-heading" className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl">
                Custom Business Software &amp;{" "}
                <span className="text-copper-gradient">Automation Solutions</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#A6ADC8]">
              Explore how UR Tech Solutions approaches common business challenges with custom ERP software, order management automation and SEO-friendly website development. These illustrative scenarios show potential solutions and benefits.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Scenario Tabs */}
        <ScrollReveal delayMs={100}>
          <div
            role="group"
            aria-label="Business problem scenarios"
            className="mt-8 sm:mt-10 grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3"
          >
            {SOLUTION_CASES.map((item) => {
              const selected = item.id === current.id;
              return (
                <button
                  key={item.id}
                  aria-pressed={selected}
                  aria-controls="solution-panel"
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full sm:w-auto text-center rounded-xl px-4 sm:px-5 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C] ${selected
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
          <div id="solution-panel">
            {SOLUTION_CASES.map((scenario) => (
              <div key={scenario.id} hidden={scenario.id !== activeId}>
                <div className="mt-6 sm:mt-8 grid gap-5 sm:gap-6 lg:grid-cols-3">
                  {/* 1. Problem */}
                  <div className="glass-card rounded-2xl p-5 sm:p-7 flex flex-col justify-between border-l-2 border-l-rose-400/70">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-3 py-1 font-mono text-xs font-semibold text-rose-300 border border-rose-400/20">
                          <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
                          01. The Problem
                        </span>
                        <span className="font-mono text-[11px] text-[#A6ADC8]">
                          {scenario.category}
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-bold text-[#F8F5F1]">
                        {scenario.problemTitle}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#A6ADC8]">
                        {scenario.problemDetail}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 text-xs font-mono text-[#A6ADC8]/80">
                      <span>Manual Bottleneck</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[#E8A87C]" />
                      <span className="text-[#E8A87C]">System Redesign</span>
                    </div>
                  </div>

                  {/* 2. Solution */}
                  <div className="glass-card rounded-2xl p-5 sm:p-7 flex flex-col justify-between border-l-2 border-l-[#E8A87C]">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D98A5F]/15 px-3 py-1 font-mono text-xs font-semibold text-[#E8A87C] border border-[#E8A87C]/30">
                        <Cpu aria-hidden="true" className="h-3.5 w-3.5" />
                        02. Engineered Solution
                      </span>

                      <h3 className="mt-5 text-xl font-bold text-[#F8F5F1]">
                        {scenario.solutionTitle}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#A6ADC8]">
                        {scenario.solutionDetail}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {scenario.architectureTags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0B0E23]/80 px-2.5 py-1 text-xs font-medium text-[#F8F5F1]/90 border border-white/10"
                        >
                          <Check aria-hidden="true" className="h-3 w-3 text-[#E8A87C]" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 3. Impact */}
                  <div className="glass-card rounded-2xl p-5 sm:p-7 flex flex-col justify-between bg-gradient-to-br from-[#181D3D]/90 via-[#181D3D]/80 to-[#3B1E6D]/35">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300 border border-emerald-400/20">
                        <TrendingUp aria-hidden="true" className="h-3.5 w-3.5" />
                        03. Potential Benefits
                      </span>

                      <div className="mt-5 space-y-3 sm:space-y-4">
                        {scenario.impactMetrics.map((metric) => (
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
                      className="mt-6 focus-visible:ring-2 focus-visible:ring-[#E8A87C] inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8A87C]/35 bg-[#0B0E23]/70 px-4 py-2.5 text-sm font-semibold text-[#E8A87C] transition-all hover:bg-copper-gradient hover:text-[#0B0E23]"
                    >
                      Discuss Your Software Needs
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
