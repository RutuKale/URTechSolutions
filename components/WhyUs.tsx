import { Target, Puzzle, Zap, ShieldCheck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const PILLARS = [
  {
    id: "business-focused-software-development",
    title: "Business-Focused Software Development",
    description:
      "We understand your business requirements, operational challenges and existing workflows before developing software solutions. Our approach focuses on improving productivity, reducing manual work and supporting business growth.",
    icon: Target,
  },
  {
    id: "custom-scalable-software-architecture",
    title: "Custom & Scalable Software Architecture",
    description:
      "We develop tailor-made ERP systems, business management software, web applications and client portals designed around your unique workflows, business rules and user access requirements.",
    icon: Puzzle,
  },
  {
    id: "modern-software-development-technologies",
    title: "Modern Technologies & Performance",
    description:
      "We use modern software development technologies, including Next.js, TypeScript, Tailwind CSS, Cloud Firestore and modular APIs, to build responsive, maintainable and scalable software applications.",
    icon: Zap,
  },
  {
    id: "software-maintenance-and-support",
    title: "Dedicated Software Support & Maintenance",
    description:
      "We provide ongoing technical support, application maintenance, security updates, performance optimization and feature enhancements to help your software evolve with your business needs.",
    icon: ShieldCheck,
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-28 scroll-mt-24"
    >
      {/* Decorative Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 bottom-0 h-80 w-80 rounded-full bg-[#D98A5F]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:gap-12 lg:grid-cols-12 lg:items-center">

          {/* Left Narrative */}
          <ScrollReveal className="lg:col-span-5">

            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A87C]">
              Why Choose UR Tech Solutions
            </span>

            {/* SEO-Friendly Section Heading */}
            <h2
              id="why-us-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl"
            >
              Your Custom Software{" "}
              <span className="text-copper-gradient">
                Development Partner
              </span>
            </h2>

            {/* SEO-Friendly Company Description */}
            <p className="mt-4 text-base leading-relaxed text-[#A6ADC8]">
              UR Tech Solutions is a custom software development
              company focused on building scalable, user-friendly
              and business-oriented digital solutions. From ERP
              software and professional websites to custom web
              applications and AI-powered business automation,
              we develop solutions that align with your operational
              requirements and long-term business goals.
            </p>

            {/* Engineering Promise */}
            <div className="mt-8 rounded-2xl border border-[#E8A87C]/20 bg-[#181D3D]/60 p-5">

              <h3 className="font-mono text-xs uppercase tracking-wider text-[#E8A87C]">
                Our Software Development Commitment
              </h3>

              <p className="mt-2 text-sm text-[#F8F5F1]/90 leading-relaxed">
                We focus on clean and maintainable source code,
                documented APIs, intuitive UI/UX design, secure
                software architecture, transparent communication
                and source code ownership according to agreed
                project terms.
              </p>

            </div>
          </ScrollReveal>

          {/* Right 2x2 Differentiators Grid */}
          <div className="lg:col-span-7 grid gap-4 sm:gap-5 sm:grid-cols-2">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;

              return (
                <ScrollReveal
                  key={pillar.id}
                  delayMs={index * 90}
                >
                  <article
                    id={pillar.id}
                    aria-labelledby={`${pillar.id}-heading`}
                    className="glass-card h-full rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 scroll-mt-28"
                  >

                    {/* Feature Icon */}
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-copper-gradient/15 border border-[#E8A87C]/30 text-[#E8A87C]">
                      <Icon
                        aria-hidden="true"
                        className="h-5 w-5"
                      />
                    </div>

                    {/* SEO-Friendly Feature Heading */}
                    <h3
                      id={`${pillar.id}-heading`}
                      className="mt-4 text-lg font-bold text-[#F8F5F1]"
                    >
                      {pillar.title}
                    </h3>

                    {/* Feature Description */}
                    <p className="mt-2 text-sm leading-relaxed text-[#A6ADC8]">
                      {pillar.description}
                    </p>

                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}