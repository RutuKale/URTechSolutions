import { Target, Puzzle, Zap, ShieldCheck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const PILLARS = [
  {
    title: "Problem-First Engineering",
    description:
      "We never force technology onto a business before understanding the workflow. Every feature exists to save time, eliminate errors, or unlock revenue.",
    icon: Target,
  },
  {
    title: "Tailor-Made Architecture",
    description:
      "No bloated one-size-fits-all templates or rigid SaaS workarounds. Your ERP, portal, or app is crafted around your exact rules and permissions.",
    icon: Puzzle,
  },
  {
    title: "Modern, High-Speed Tech Stack",
    description:
      "Built on battle-tested technologies—Next.js, TypeScript, Tailwind CSS, Cloud Firestore, and modular APIs—for instant responsiveness and clean maintainability.",
    icon: Zap,
  },
  {
    title: "Dedicated Support & Scalability",
    description:
      "From day-one launch through multi-year expansion, we provide proactive maintenance, security updates, and seamless feature scaling.",
    icon: ShieldCheck,
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden py-14 sm:py-20 lg:py-28">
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
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl">
              Built Like an{" "}
              <span className="text-copper-gradient">In-House Engineering</span>{" "}
              Partner
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A6ADC8]">
              Off-the-shelf software forces your team to change how they work.
              We build systems that fit your business like a glove—combining
              enterprise-grade engineering with transparent, founder-friendly
              execution.
            </p>

            <div className="mt-8 rounded-2xl border border-[#E8A87C]/20 bg-[#181D3D]/60 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#E8A87C]">
                Our Engineering Promise
              </p>
              <p className="mt-2 text-sm text-[#F8F5F1]/90 leading-relaxed">
                Clean source code ownership, documented APIs, intuitive user
                interfaces, and direct communication with the engineers building
                your product.
              </p>
            </div>
          </ScrollReveal>

          {/* Right 2x2 Differentiators Grid */}
          <div className="lg:col-span-7 grid gap-4 sm:gap-5 sm:grid-cols-2">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal key={pillar.title} delayMs={index * 90}>
                  <div className="glass-card h-full rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-copper-gradient/15 border border-[#E8A87C]/30 text-[#E8A87C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#F8F5F1]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A6ADC8]">
                      {pillar.description}
                    </p>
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
