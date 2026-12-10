"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ImagePlus,
  Database,
  Sparkles,
  Bot,
  Workflow,
  Layers,
  Code2,
  type LucideIcon,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

type ProjectCategory = "All" | "ERP & Software" | "AI & Agents" | "Web Platforms";

interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  serviceType: string;
  summary: string;
  outcome: string;
  tags: string[];
  /**
   * Add your project image to `public/projects/` (e.g. `/projects/project-1.jpg`)
   * and set `imageSrc` below. Leave as `null` to display the styled preview slot.
   */
  imageSrc: string | null;
  imageAlt: string;
  expectedFile: string;
  icon: LucideIcon;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "samruddhi-pet-shop",
    number: "01",
    title: "Samruddhi Pet Shop",
    category: "Web Platforms",
    serviceType: "AI Website Development",
    summary:
      "A pet shop e-commerce website and pet care portal featuring product discovery, grooming appointment booking and online order tracking.",
    outcome: "Online orders & grooming bookings",
    tags: ["Next.js", "E-Commerce", "Booking Flow"],
    imageSrc: "/projects/samruddhi-pet-shop.png",
    imageAlt: "Samruddhi Pet Shop e-commerce website preview",
    expectedFile: "/projects/samruddhi-pet-shop.png",
    icon: Sparkles,
  },
  {
    id: "golden-hour-hospital",
    number: "02",
    title: "Golden Hour Hospital",
    category: "ERP & Software",
    serviceType: "Custom Software Development",
    summary:
      "Hospital management software designed to centralize emergency triage, ICU bed availability, OPD appointment scheduling, laboratory reports and TPA billing.",
    outcome: "Centralized hospital workflows",
    tags: ["Healthcare", "OPD & IPD", "Role-Based Access"],
    imageSrc: "/projects/golden-hour-hospital.png",
    imageAlt: "Golden Hour Hospital management software dashboard",
    expectedFile: "/projects/golden-hour-hospital.png",
    icon: Layers,
  },
  {
    id: "urlaziz-restaurant",
    number: "03",
    title: "URLaziz Restaurant Management System",
    category: "ERP & Software",
    serviceType: "Software Development",
    summary:
      "Restaurant management software with a point-of-sale (POS) system, kitchen order ticket (KOT) routing, table management, digital menus and daily revenue analytics.",
    outcome: "Connected POS & kitchen operations",
    tags: ["POS & KOT", "Table Floor Plan", "Analytics"],
    imageSrc: "/projects/urlaziz-restaurant.png",
    imageAlt: "URLaziz restaurant management software preview",
    expectedFile: "/projects/urlaziz-restaurant.png",
    icon: Code2,
  },
  {
    id: "ur-stay-hotel",
    number: "04",
    title: "UR Stay Hotel Management System",
    category: "ERP & Software",
    serviceType: "Software Development",
    summary:
      "Cloud-based hotel management software for room occupancy tracking, front-desk check-ins, housekeeping, online travel agency (OTA) channel synchronization and GST billing.",
    outcome: "Centralized hotel operations",
    tags: ["Hospitality", "Channel Sync", "GST Billing"],
    imageSrc: "/projects/ur-stay-hotel.png",
    imageAlt: "UR Stay hotel management software preview",
    expectedFile: "/projects/ur-stay-hotel.png",
    icon: Workflow,
  },
  {
    id: "digital-book",
    number: "05",
    title: "Digital Book",
    category: "AI & Agents",
    serviceType: "AI Automation Development",
    summary:
      "Digital khata and accounting software for managing customer ledgers, automated payment reminders, GST invoices and cash flow reporting.",
    outcome: "Digital ledger & payment tracking",
    tags: ["Fintech", "GST Invoicing", "Auto Reminders"],
    imageSrc: "/projects/digital-book.png",
    imageAlt: "Digital Book accounting and digital khata application preview",
    expectedFile: "/projects/digital-book.png",
    icon: Bot,
  },
  {
    id: "pharma-medical-erp",
    number: "06",
    title: "Pharma Medical ERP System",
    category: "ERP & Software",
    serviceType: "ERP Development",
    summary:
      "Pharmacy management software and pharmaceutical ERP for batch-wise medicine inventory, expiry alerts, cold-chain compliance workflows, supplier purchase orders and wholesale GST billing.",
    outcome: "Batch inventory & expiry tracking",
    tags: ["Pharma ERP", "Batch & Expiry", "GST Compliance"],
    imageSrc: "/projects/pharma-medical-erp.png",
    imageAlt: "Pharma Medical ERP pharmacy management dashboard",
    expectedFile: "/projects/pharma-medical-erp.png",
    icon: Database,
  },
];

const CATEGORIES: ProjectCategory[] = [
  "All",
  "ERP & Software",
  "AI & Agents",
  "Web Platforms",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-28 border-t border-white/5"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#3B1E6D]/30 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-[#D98A5F]/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A87C]">
                Featured Projects
              </span>
              <h2 id="projects-heading" className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl">
                Custom Software &amp; ERP{" "}
                <span className="text-copper-gradient">Development Projects</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#A6ADC8]">
                Explore UR Tech Solutions’ portfolio of custom software development,
                ERP systems, e-commerce websites and automation projects for
                healthcare, hospitality, retail and pharmaceutical businesses.
              </p>
            </div>

            {/* Responsive Category Filter */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    aria-pressed={selected}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C] ${selected
                      ? "bg-copper-gradient text-[#0B0E23] shadow-[0_8px_22px_-6px_rgba(217,138,95,0.55)]"
                      : "border border-white/10 bg-[#181D3D]/70 text-[#A6ADC8] hover:border-[#E8A87C]/40 hover:text-[#F8F5F1]"
                      }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <p className="sr-only" role="status">
          {filteredProjects.length} projects shown
        </p>

        {/* Project Grid */}
        <div className="mt-10 sm:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <ScrollReveal key={project.id} delayMs={index * 70}>
                <article id={project.id} aria-labelledby={`${project.id}-heading`} className="glass-card group scroll-mt-28 flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5">
                  {/* Project Image Slot (16:10 Aspect Ratio) */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0B0E23]">
                    {project.imageSrc ? (
                      <Image
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="relative flex h-full w-full flex-col items-center justify-center p-5 text-center circuit-grid-bg">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#3B1E6D]/35 via-transparent to-[#D98A5F]/20"
                        />
                        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8A87C]/35 bg-[#181D3D]/90 text-[#E8A87C] shadow-[0_0_24px_rgba(217,138,95,0.25)] transition-transform duration-300 group-hover:scale-110">
                          <Icon aria-hidden="true" className="h-6 w-6" />
                        </div>
                        <div className="relative z-10 mt-3 inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#E8A87C]/35 bg-[#111633]/90 px-3 py-1 font-mono text-[11px] text-[#E8A87C]">
                          <ImagePlus aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Project preview</span>
                        </div>
                        <p className="relative z-10 mt-1.5 font-mono text-[10px] text-[#A6ADC8]/80">
                          {project.title}
                        </p>
                      </div>
                    )}

                    {/* Top Corner Badges */}
                    <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="rounded-lg border border-white/15 bg-[#0B0E23]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E8A87C] backdrop-blur-md">
                        {project.serviceType}
                      </span>
                      <span className="rounded-lg border border-white/10 bg-[#0B0E23]/85 px-2 py-1 font-mono text-[10px] font-bold text-[#F8F5F1] backdrop-blur-md">
                        #{project.number}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 id={`${project.id}-heading`} className="text-lg sm:text-xl font-bold text-[#F8F5F1] group-hover:text-[#E8A87C] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#A6ADC8] flex-grow">
                      {project.summary}
                    </p>

                    {/* Project Focus */}
                    <div className="mt-4 rounded-xl border border-[#E8A87C]/15 bg-[#0B0E23]/70 px-3.5 py-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#A6ADC8]">
                        Focus
                      </span>
                      <span className="text-xs font-bold text-copper-gradient text-right">
                        {project.outcome}
                      </span>
                    </div>

                    {/* Tags & Inquiry Link */}
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[#181D3D]/90 px-2 py-0.5 text-[11px] font-medium text-[#F8F5F1]/85 border border-white/8"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <a
                        href="/#contact"
                        aria-label={`Request a solution similar to ${project.title}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E8A87C]/30 bg-[#0B0E23]/80 text-[#E8A87C] transition-colors hover:bg-copper-gradient hover:text-[#0B0E23] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C]"
                      >
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
