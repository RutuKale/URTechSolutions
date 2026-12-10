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
    id: "ai-website-development",
    title: "AI-Powered Website Development",
    description:
      "Professional website development services for startups, small businesses and enterprises. We build responsive, SEO-friendly websites using Next.js, enhanced with AI chatbots, smart lead generation and personalized user experiences.",
    icon: Sparkles,
    highlights: [
      "AI chatbots & intelligent lead generation",
      "Website performance & technical SEO",
      "Responsive mobile-first website design",
    ],
  },
  {
    id: "software-development",
    title: "Full-Stack Software Development",
    description:
      "Scalable full-stack software development services for businesses looking to digitize their operations. We develop secure web applications, desktop software and cloud-based platforms using modern technologies and reliable APIs.",
    icon: Code2,
    highlights: [
      "Full-stack web & desktop applications",
      "Secure authentication & role-based access",
      "Software testing & cloud deployment",
    ],
  },
  {
    id: "erp-software-development",
    title: "Custom ERP Software Development",
    description:
      "Custom enterprise resource planning (ERP) software solutions that help businesses manage inventory, procurement, GST billing, accounting, HR and multi-branch operations through a centralized management system.",
    icon: Database,
    highlights: [
      "Inventory & warehouse management software",
      "Automated GST billing & accounting",
      "Multi-branch business management dashboards",
    ],
  },
  {
    id: "custom-software-development",
    title: "Custom Software Development",
    description:
      "Tailor-made business software development solutions designed around your unique operational requirements. We help businesses replace manual processes, spreadsheets and rigid software templates with scalable custom management systems.",
    icon: Layers,
    highlights: [
      "Customized business management software",
      "Legacy software migration & API integration",
      "Full source code & IP ownership",
    ],
  },
  {
    id: "ai-workflow-development",
    title: "AI Workflow Development",
    description:
      "Intelligent AI workflow development services that combine large language models (LLMs), optical character recognition (OCR), document processing and business logic to automate complex workflows and support faster business decisions.",
    icon: GitBranch,
    highlights: [
      "AI-powered document & invoice processing",
      "Intelligent data classification & routing",
      "Human-in-the-loop approval workflows",
    ],
  },
  {
    id: "ai-business-automation",
    title: "AI Business Automation Solutions",
    description:
      "AI-powered business process automation services designed to reduce repetitive manual tasks and improve operational efficiency. We integrate CRM systems, ERP software, WhatsApp, email and business databases into connected automated workflows.",
    icon: Zap,
    highlights: [
      "CRM, WhatsApp & email automation",
      "Automated data entry & synchronization",
      "Real-time notifications & SLA monitoring",
    ],
  },
  {
    id: "agentic-ai-development",
    title: "Agentic AI Development & Integration",
    description:
      "Custom AI agent development and integration services for businesses. We build intelligent, tool-enabled AI agents for customer support, appointment booking, lead qualification, enterprise knowledge retrieval and multi-system task automation.",
    icon: Bot,
    highlights: [
      "RAG-based AI agents & tool integration",
      "AI customer support & lead qualification",
      "Guardrailed enterprise AI integration",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#111633]/65 border-t border-white/5"
    >
      {/* Subtle Background Wave Curve Accent */}
      <svg
        aria-hidden="true"
        focusable="false"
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

            {/* SEO-Optimized Section Heading */}
            <h2
              id="services-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl"
            >
              Software Development &amp;{" "}
              <span className="text-copper-gradient">
                AI Automation Services
              </span>
            </h2>

            {/* SEO-Optimized Section Description */}
            <p className="mt-4 text-base text-[#A6ADC8] sm:text-lg">
              UR Tech Solutions provides custom software development,
              professional website development, ERP software solutions,
              AI workflow automation and intelligent AI agent development
              services to help businesses streamline operations,
              reduce manual work and scale efficiently.
            </p>

          </div>
        </ScrollReveal>

        {/* Software Development Service Cards */}
        <div className="mt-10 sm:mt-14 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;

            return (
              <ScrollReveal
                key={service.id}
                delayMs={index * 70}
                className={
                  index === SERVICES.length - 1
                    ? "sm:col-span-2 lg:col-span-1"
                    : ""
                }
              >
                <article
                  id={service.id}
                  aria-labelledby={`${service.id}-heading`}
                  className="glass-card group relative flex h-full flex-col rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 scroll-mt-28"
                >

                  {/* Service Icon */}
                  <div className="mb-4 sm:mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E8A87C]/30 bg-gradient-to-br from-[#D98A5F]/20 to-[#3B1E6D]/30 text-[#E8A87C] transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(217,138,95,0.35)]">
                    <Icon
                      aria-hidden="true"
                      className="h-6 w-6"
                    />
                  </div>

                  {/* SEO-Friendly Service Heading */}
                  <h3
                    id={`${service.id}-heading`}
                    className="text-lg sm:text-xl font-bold text-[#F8F5F1] group-hover:text-[#E8A87C] transition-colors"
                  >
                    {service.title}
                  </h3>

                  {/* Service Description */}
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A6ADC8] flex-grow">
                    {service.description}
                  </p>

                  {/* Service Features */}
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#F8F5F1]/90"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D98A5F]"
                        />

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