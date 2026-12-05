import {
  Sparkles,
  Code2,
  Database,
  Layers,
  GitBranch,
  Zap,
  Bot,
  CheckCircle2,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const SERVICES = [
  {
    title: "AI Website Development",
    description:
      "High-converting, SEO-ready websites enhanced with AI chat assistants, smart lead capture, dynamic personalization, and blazing-fast Next.js architecture.",
    icon: Sparkles,
    highlights: [
      "AI-assisted lead capture & smart search",
      "Sub-second load speed & technical SEO",
      "Responsive mobile-first UI/UX",
    ],
  },
  {
    title: "Software Development",
    description:
      "Reliable, maintainable full-stack software products engineered with modern frameworks, clean APIs, and cloud infrastructure built for long-term growth.",
    icon: Code2,
    highlights: [
      "Full-stack web & desktop platforms",
      "Secure authentication & role control",
      "Automated testing & cloud deployment",
    ],
  },
  {
    title: "ERP Development",
    description:
      "End-to-end enterprise resource planning unifying inventory, procurement, GST/billing, accounting, HR, and multi-branch operations in real time.",
    icon: Database,
    highlights: [
      "Live inventory & warehouse tracking",
      "Automated invoicing & ledger sync",
      "Multi-branch executive dashboards",
    ],
  },
  {
    title: "Custom Software Development",
    description:
      "100% tailor-made systems crafted around your exact operational rules—eliminating rigid SaaS templates and fragmented spreadsheet workarounds.",
    icon: Layers,
    highlights: [
      "Architected for your unique workflows",
      "Legacy data migration & API bridges",
      "Full source code & IP ownership",
    ],
  },
  {
    title: "AI Workflow Development",
    description:
      "Intelligent multi-step pipelines combining LLMs, document parsing, OCR, and business logic to route data, summarize reports, and accelerate decisions.",
    icon: GitBranch,
    highlights: [
      "Automated document & invoice extraction",
      "Context-aware routing & classification",
      "Human-in-the-loop approval gates",
    ],
  },
  {
    title: "AI Automation Development",
    description:
      "Always-on operational automations connecting your CRM, ERP, WhatsApp, email, and internal databases so repetitive manual tasks run automatically.",
    icon: Zap,
    highlights: [
      "CRM, WhatsApp & email triggers",
      "Zero manual data re-entry",
      "Real-time alerts & SLA monitoring",
    ],
  },
  {
    title: "Agentic AI Development and Integration",
    description:
      "Autonomous, tool-enabled AI agents capable of handling customer support, booking, internal knowledge retrieval, and multi-system task execution.",
    icon: Bot,
    highlights: [
      "RAG knowledge-base & tool calling",
      "24/7 support & lead qualification",
      "Guardrailed enterprise integration",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#111633]/65 border-t border-white/5"
    >
      {/* Subtle Background Wave Curve Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        className="pointer-events-none absolute top-0 left-0 w-full opacity-20"
        preserveAspectRatio="none"
      >
        <path
          d="M0,64 C320,130 720,0 1440,80"
          fill="none"
          stroke="#D98A5F"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A87C]">
              Our Services
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl">
              Software &amp; AI Engineered Around{" "}
              <span className="text-copper-gradient">Your Operations</span>
            </h2>
            <p className="mt-4 text-base text-[#A6ADC8] sm:text-lg">
              From custom ERP systems and websites to autonomous AI agents and
              workflow automations—built to eliminate manual bottlenecks and
              scale cleanly.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 sm:mt-14 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <ScrollReveal
                key={service.title}
                delayMs={index * 70}
                className={
                  index === SERVICES.length - 1
                    ? "sm:col-span-2 lg:col-span-1"
                    : ""
                }
              >
                <article className="glass-card group relative flex h-full flex-col rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5">
                  <div className="mb-4 sm:mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E8A87C]/30 bg-gradient-to-br from-[#D98A5F]/20 to-[#3B1E6D]/30 text-[#E8A87C] transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(217,138,95,0.35)]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#F8F5F1] group-hover:text-[#E8A87C] transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A6ADC8] flex-grow">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#F8F5F1]/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D98A5F]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
