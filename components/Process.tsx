import { Search, Compass, Code2, Rocket } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover & Analyze",
    subtitle: "Understanding the real-world bottleneck",
    description:
      "We map your current workflows, pain points, data silos, and user journeys to pinpoint where custom software delivers the highest ROI.",
    icon: Search,
  },
  {
    step: "02",
    title: "Architect & Design",
    subtitle: "UI/UX & scalable system blueprint",
    description:
      "We craft intuitive interfaces, relational data models, and modular cloud architectures built for security, clarity, and future expansion.",
    icon: Compass,
  },
  {
    step: "03",
    title: "Build & Integrate",
    subtitle: "Agile full-stack development",
    description:
      "Rapid sprint-based engineering with clean TypeScript/Next.js, mobile frameworks, APIs, and automated testing—with transparent demos at every milestone.",
    icon: Code2,
  },
  {
    step: "04",
    title: "Deploy & Scale",
    subtitle: "Launch, support, and continuous optimization",
    description:
      "Zero-downtime rollout, team onboarding, performance monitoring, and dedicated ongoing engineering support as your business evolves.",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative py-14 sm:py-20 lg:py-28 bg-[#111633]/65 border-y border-white/5 overflow-hidden"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A87C]">
              How We Work
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl">
              A Disciplined{" "}
              <span className="text-copper-gradient">4-Step Circuit</span> From
              Idea to Scale
            </h2>
            <p className="mt-4 text-base text-[#A6ADC8] sm:text-lg">
              Predictable engineering milestones with clear communication—no
              black-box surprises.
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

          <div className="grid gap-6 sm:gap-8 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.step} delayMs={index * 100}>
                  <div className="relative flex lg:flex-col items-start lg:items-center gap-3.5 sm:gap-5 lg:gap-0 lg:text-center pl-2 lg:pl-0">
                    {/* Circuit Node Icon */}
                    <div className="relative z-10 flex h-12 w-12 sm:h-14 sm:w-14 lg:h-22 lg:w-22 shrink-0 items-center justify-center rounded-2xl border border-[#E8A87C]/45 bg-[#0B0E23] shadow-[0_0_28px_rgba(217,138,95,0.28)]">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-[#E8A87C]" />
                      <span className="absolute -top-2 -right-2 sm:-top-2.5 sm:-right-2.5 rounded-full bg-copper-gradient px-1.5 sm:px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold text-[#0B0E23] shadow">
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
