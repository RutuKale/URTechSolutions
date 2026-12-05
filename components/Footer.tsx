import Image from "next/image";
import { Instagram, Linkedin, Mail, ArrowUpRight } from "lucide-react";

const QUICK_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Solutions", href: "#solutions" },
  { label: "Process", href: "#process" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative overflow-hidden border-t border-[#E8A87C]/15 bg-[#0B0E23] pt-14 pb-10">
      {/* Subtle Logo-Inspired Parametric Wave Accent */}
      <svg
        aria-hidden="true"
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
        <div className="grid gap-10 md:grid-cols-12 items-start">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a href="#top" className="inline-flex items-center gap-3.5 group">
              <div className="h-14 w-14 overflow-hidden rounded-full p-[1.5px] bg-gradient-to-br from-[#E8A87C] via-[#D98A5F] to-[#3B1E6D] shadow-[0_0_24px_rgba(217,138,95,0.28)]">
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
                  UR <span className="text-copper-gradient">Tech</span> Solutions
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E8A87C]">
                  Custom Software &amp; ERP Solutions
                </p>
              </div>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[#A6ADC8]">
              Engineering scalable ERP systems, websites, internal business
              automation, and mobile/web applications that solve real-world
              operational challenges.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E8A87C]">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1 text-sm text-[#A6ADC8] transition-colors hover:text-[#F8F5F1]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Social */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E8A87C]">
              Connect
            </h3>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/urtech_solutions/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UR Tech Solutions on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#181D3D]/80 text-[#A6ADC8] transition-all hover:border-[#E8A87C]/60 hover:text-[#E8A87C] hover:-translate-y-0.5"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/ur-tech-solutions-98b643452/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UR Tech Solutions on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#181D3D]/80 text-[#A6ADC8] transition-all hover:border-[#E8A87C]/60 hover:text-[#E8A87C] hover:-translate-y-0.5"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:info@urtechsolutions.in"
                aria-label="Email UR Tech Solutions"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#181D3D]/80 text-[#A6ADC8] transition-all hover:border-[#E8A87C]/60 hover:text-[#E8A87C] hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8A87C] hover:underline"
            >
              Book a free consultation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 border-t border-white/10 pt-6 text-center sm:text-left text-xs text-[#A6ADC8]">
          <p>
            &copy; {currentYear} UR Tech Solutions. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#A6ADC8]/80">
            Crafted with precision &middot; Custom Software &amp; ERP Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}
