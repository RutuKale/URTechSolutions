import { Search, Compass, Code2, Rocket } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const PROCESS_STEPS = [
  {
    id: "software-requirement-analysis",
    step: "01",
    title: "Requirement Analysis & Discovery",
    subtitle: "Business analysis & software consultation",
    description:
      "We analyze your business requirements, existing workflows, operational challenges, data management needs and user journeys to identify the right custom software solution for your business.",
    icon: Search,
  },
  {
    id: "software-architecture-design",
    step: "02",
    title: "Software Architecture & UI/UX Design",
    subtitle: "User-friendly design & scalable architecture",
    description:
      "We create intuitive UI/UX designs, structured database models and scalable software architectures focused on security, usability, performance and future business expansion.",
    icon: Compass,
  },
  {
    id: "full-stack-development-testing",
    step: "03",
    title: "Software Development & Testing",
    subtitle: "Agile full-stack development & integration",
    description:
      "We develop custom software, responsive web applications and business management systems using modern technologies, secure APIs, agile development practices and software testing, with regular milestone demonstrations.",
    icon: Code2,
  },
  {
    id: "software-deployment-maintenance",
    step: "04",
    title: "Deployment, Support & Maintenance",
    subtitle: "Cloud deployment & continuous optimization",
    description:
      "We manage software deployment, user onboarding, performance monitoring, application maintenance and ongoing technical support to help your software evolve with your business requirements.",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative py-14 sm:py-20 lg:py-28 bg-[#111633]/65 border-y border-white/5 overflow-hidden scroll-mt-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">

            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A87C]">
              How We Work
            </span>

            {/* SEO-Friendly Section Heading */}
            <h2
              id="process-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl"
            >
              Our 4-Step{" "}
              <span className="text-copper-gradient">
                Software Development Process
              </span>
            </h2>

            {/* SEO-Friendly Section Description */}
            <p className="mt-4 text-base text-[#A6ADC8] sm:text-lg">
              UR Tech Solutions follows a structured software
              development process, from business requirement analysis
              and UI/UX design to full-stack development, software
              testing, cloud deployment and ongoing technical support.
              We focus on clear communication, quality and scalable
              business solutions.
            </p>

          </div>
        </ScrollReveal>

        {/* Timeline Wrapper */}
        <div className="relative mt-10 sm:mt-16">

          {/* Horizontal Glowing Copper Circuit Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#D98A5F]/20 via-[#E8A87C] to-[#D98A5F]/20 shadow-[0_0_16px_rgba(232,168,124,0.65)]"
          />

          {/* Vertical Glowing Copper Circuit Line (Mobile/Tablet) */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-[31px] sm:left-[35px] w-[2px] bg-gradient-to-b from-[#E8A87C] via-[#D98A5F]/60 to-[#3B1E6D]"
          />

          {/* Semantic Ordered Process Timeline */}
          <ol
            role="list"
            className="grid list-none gap-6 sm:gap-8 lg:grid-cols-4"
          >
            {PROCESS_STEPS.map((item, index) => {
              const Icon = item.icon;

              return (
                <li
                  key={item.id}
                  id={item.id}
                  className="min-w-0 scroll-mt-28"
                >
                  <ScrollReveal delayMs={index * 100}>

                    <div className="relative flex lg:flex-col items-start lg:items-center gap-3.5 sm:gap-5 lg:gap-0 lg:text-center pl-2 lg:pl-0">

                      {/* Circuit Node Icon */}
                      <div className="relative z-10 flex h-12 w-12 sm:h-14 sm:w-14 lg:h-22 lg:w-22 shrink-0 items-center justify-center rounded-2xl border border-[#E8A87C]/45 bg-[#0B0E23] shadow-[0_0_28px_rgba(217,138,95,0.28)]">

                        <Icon
                          aria-hidden="true"
                          className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-[#E8A87C]"
                        />

                        <span
                          aria-hidden="true"
                          className="absolute -top-2 -right-2 sm:-top-2.5 sm:-right-2.5 rounded-full bg-copper-gradient px-1.5 sm:px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold text-[#0B0E23] shadow"
                        >
                          {item.step}
                        </span>

                      </div>

                      {/* Step Content Card */}
                      <div className="glass-card lg:mt-7 min-w-0 flex-1 w-full rounded-2xl p-4 sm:p-6 text-left">

                        <h3 className="text-lg font-bold text-[#F8F5F1]">
                          {item.title}
                        </h3>

                        <p className="mt-1 font-mono text-xs text-[#E8A87C]">
                          {item.subtitle}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[#A6ADC8]">
                          {item.description}
                        </p>

                      </div>

                    </div>

                  </ScrollReveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}