import { Database, Globe, Workflow, Smartphone, CheckCircle2 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const SERVICES = [
  {
    title: "Custom ERP Solutions",
    description:
      "End-to-end resource planning, inventory control, automated billing, and multi-branch workflow automation tailored specifically to your business operations.",
    icon: Database,
    highlights: [
      "Real-time inventory & stock alerts",
      "Role-based access & GST/invoicing",
      "Unified multi-department reporting",
    ],
  },
  {
    title: "Websites & Web Platforms",
    description:
      "High-speed, responsive, SEO-engineered corporate websites, interactive product showcases, and self-service customer portals that convert visitors into leads.",
    icon: Globe,
    highlights: [
      "Next.js performance & Core Web Vitals",
      "Conversion-focused UI/UX architecture",
      "Secure CMS & client portal integration",
    ],
  },
  {
    title: "Business Systems & Automation",
    description:
      "Internal dashboards, custom CRM pipelines, and automated operational tools engineered to eliminate spreadsheet chaos and manual bottlenecks.",
    icon: Workflow,
    highlights: [
      "Automated approvals & order tracking",
      "Custom API & third-party integrations",
      "Live KPI & executive analytics",
    ],
  },
  {
    title: "Mobile & Web Applications",
    description:
      "Cross-platform mobile apps and progressive web applications engineered for rock-solid reliability, data security, and intuitive everyday usability.",
    icon: Smartphone,
    highlights: [
      "Android, iOS & responsive web parity",
      "Offline-capable field synchronization",
      "Scalable cloud backend architecture",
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
              Core Capabilities
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl">
              Software Engineered Around{" "}
              <span className="text-copper-gradient">Your Operations</span>
            </h2>
            <p className="mt-4 text-base text-[#A6ADC8] sm:text-lg">
              Every system we build starts with your operational bottlenecks and
              scales cleanly as your team, customers, and revenue grow.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 sm:mt-14 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.title} delayMs={index * 90}>
                <article className="glass-card group relative flex h-full flex-col rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E8A87C]/30 bg-gradient-to-br from-[#D98A5F]/20 to-[#3B1E6D]/30 text-[#E8A87C] transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(217,138,95,0.35)]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-bold text-[#F8F5F1] group-hover:text-[#E8A87C] transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A6ADC8] flex-grow">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-4">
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
