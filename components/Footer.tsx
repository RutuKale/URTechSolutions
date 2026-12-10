import Image from "next/image";
import Link from "next/link";
import {
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Our Process", href: "/#process" },
  { label: "Why Choose Us", href: "/#why-us" },
  { label: "Contact Us", href: "/#contact" },
];

const SERVICE_LINKS = [
  {
    label: "AI Website Development",
    href: "/#ai-website-development",
  },
  {
    label: "Full-Stack Software Development",
    href: "/#software-development",
  },
  {
    label: "Custom ERP Development",
    href: "/#erp-software-development",
  },
  {
    label: "Custom Software Development",
    href: "/#custom-software-development",
  },
  {
    label: "AI Workflow Development",
    href: "/#ai-workflow-development",
  },
  {
    label: "AI Business Automation",
    href: "/#ai-business-automation",
  },
  {
    label: "Agentic AI Development",
    href: "/#agentic-ai-development",
  },
];

const SOCIAL_LINKS = [
  {
    label: "UR Tech Solutions on Instagram",
    href: "https://www.instagram.com/urtech_solutions/",
    icon: Instagram,
  },
  {
    label: "UR Tech Solutions on LinkedIn",
    href: "https://www.linkedin.com/in/ur-tech-solutions-98b643452/",
    icon: Linkedin,
  },
  {
    label: "Contact UR Tech Solutions on WhatsApp",
    href: "https://wa.me/917841095520",
    icon: MessageCircle,
  },
  {
    label: "Email UR Tech Solutions",
    href: "mailto:info@urtechsolutions.in",
    icon: Mail,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#E8A87C]/15 bg-[#0B0E23] pt-14 pb-10">

      {/* Decorative Background Wave */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1440 120"
        className="pointer-events-none absolute bottom-0 left-0 w-full opacity-15"
        preserveAspectRatio="none"
      >
        <path
          d="M0,90 Q360,20 720,75 T1440,50"
          fill="none"
          stroke="#D98A5F"
          strokeWidth="1.5"
        />
        <path
          d="M0,104 Q380,45 760,85 T1440,65"
          fill="none"
          stroke="#E8A87C"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 items-start">

          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">

            <Link
              href="/"
              aria-label="UR Tech Solutions Home"
              className="inline-flex items-center gap-3.5 group rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C]"
            >
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full p-[1.5px] bg-gradient-to-br from-[#E8A87C] via-[#D98A5F] to-[#3B1E6D] shadow-[0_0_24px_rgba(217,138,95,0.28)]">
                <div className="h-full w-full overflow-hidden rounded-full bg-[#0B0E23]">
                  <Image
                    src="/logo.jpg"
                    alt="UR Tech Solutions logo"
                    width={56}
                    height={56}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div>
                <p className="text-lg font-extrabold text-[#F8F5F1]">
                  UR{" "}
                  <span className="text-copper-gradient">
                    Tech
                  </span>{" "}
                  Solutions
                </p>

                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E8A87C]">
                  Custom Software &amp; ERP Solutions
                </p>
              </div>
            </Link>

            {/* SEO-Friendly Company Description */}
            <p className="max-w-sm text-sm leading-relaxed text-[#A6ADC8]">
              UR Tech Solutions provides custom software development,
              ERP software solutions, professional website development,
              web and mobile applications, and AI-powered business
              automation services for businesses in Pune and Jalgaon,
              Maharashtra, India.
            </p>

            {/* Social Media Links */}
            <div className="flex flex-wrap items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                const isExternal = social.href.startsWith("https://");

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={
                      isExternal
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#181D3D]/80 text-[#A6ADC8] transition-all hover:border-[#E8A87C]/60 hover:text-[#E8A87C] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C]"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Navigation */}
          <nav
            aria-labelledby="footer-navigation-heading"
            className="lg:col-span-2"
          >
            <h2
              id="footer-navigation-heading"
              className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E8A87C]"
            >
              Quick Navigation
            </h2>

            <ul className="mt-4 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-sm text-[#A6ADC8] transition-colors hover:text-[#F8F5F1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C] rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Software Development Services */}
          <nav
            aria-labelledby="footer-services-heading"
            className="lg:col-span-3"
          >
            <h2
              id="footer-services-heading"
              className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E8A87C]"
            >
              Our Services
            </h2>

            <ul className="mt-4 space-y-3">
              {SERVICE_LINKS.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="inline-flex items-center text-sm leading-relaxed text-[#A6ADC8] transition-colors hover:text-[#F8F5F1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C] rounded-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Business Contact Information */}
          <div className="lg:col-span-3 space-y-4">

            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E8A87C]">
              Contact Us
            </h2>

            <address className="not-italic space-y-4">

              {/* Email */}
              <a
                href="mailto:info@urtechsolutions.in"
                className="flex items-start gap-2.5 text-sm text-[#A6ADC8] transition-colors hover:text-[#E8A87C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C] rounded-sm"
              >
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A87C]"
                />

                <span className="break-all">
                  info@urtechsolutions.in
                </span>
              </a>

              {/* Phone */}
              <a
                href="tel:+917841095520"
                className="flex items-start gap-2.5 text-sm text-[#A6ADC8] transition-colors hover:text-[#E8A87C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C] rounded-sm"
              >
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A87C]"
                />

                <span>+91 7841095520</span>
              </a>

              {/* Business Service Areas */}
              <div className="flex items-start gap-2.5 text-sm text-[#A6ADC8]">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A87C]"
                />

                <div>
                  <p>Serving Pune &amp; Jalgaon</p>
                  <p>Maharashtra, India</p>
                </div>
              </div>

            </address>

            {/* Consultation CTA */}
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8A87C] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C] rounded-sm"
            >
              Request a Project Consultation

              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4"
              />
            </Link>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 border-t border-white/10 pt-6 text-center sm:text-left text-xs text-[#A6ADC8]">

          <p>
            &copy; {currentYear} UR Tech Solutions.
            All rights reserved.
          </p>

          <p className="font-mono text-[11px] text-[#A6ADC8]/80">
            Custom Software &middot; ERP Development &middot;
            AI Automation
          </p>

        </div>
      </div>
    </footer>
  );
}