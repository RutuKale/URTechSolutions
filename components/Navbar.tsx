"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  {
    label: "Services",
    href: "/#services",
    ariaLabel: "Explore our software development services",
  },
  {
    label: "Projects",
    href: "/#projects",
    ariaLabel: "View our software development projects",
  },
  {
    label: "Solutions",
    href: "/#solutions",
    ariaLabel: "Explore our business software solutions",
  },
  {
    label: "Process",
    href: "/#process",
    ariaLabel: "Learn about our software development process",
  },
  {
    label: "Why Us",
    href: "/#why-us",
    ariaLabel: "Why choose UR Tech Solutions",
  },
  {
    label: "Contact",
    href: "/#contact",
    ariaLabel: "Contact UR Tech Solutions",
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close mobile navigation when Escape is pressed
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-[#0B0E23]/85 backdrop-blur-xl border-b border-[#E8A87C]/20 shadow-[0_10px_35px_-15px_rgba(0,0,0,0.85)]"
        : "bg-[#0B0E23]/60 backdrop-blur-md border-b border-white/5"
        }`}
    >
      {/* Accessibility: Skip Navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[100] focus:rounded-lg focus:bg-[#E8A87C] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#0B0E23]"
      >
        Skip to main content
      </a>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-3 sm:gap-4">

          {/* Brand Logo + Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C] rounded-xl pr-1 sm:pr-2"
            aria-label="UR Tech Solutions Home"
          >
            <div className="relative h-10 w-10 sm:h-12 sm:w-12 shrink-0 rounded-full p-[1.5px] bg-gradient-to-br from-[#E8A87C] via-[#D98A5F] to-[#3B1E6D] shadow-[0_0_20px_rgba(217,138,95,0.3)] transition-transform duration-300 group-hover:scale-105">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#0B0E23]">
                <Image
                  src="/logo.jpg"
                  alt="UR Tech Solutions logo"
                  width={48}
                  height={48}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex min-w-0 flex-col">
              <span className="truncate text-base sm:text-lg font-extrabold tracking-tight text-[#F8F5F1] leading-none">
                UR{" "}
                <span className="text-copper-gradient">
                  Tech
                </span>{" "}
                Solutions
              </span>

              <span className="mt-1 truncate font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#A6ADC8]">
                Custom Software &amp; ERP
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-label={link.ariaLabel}
                className="rounded-lg px-2.5 lg:px-3.5 py-2 text-sm font-medium text-[#A6ADC8] transition-colors duration-200 hover:bg-[#181D3D]/70 hover:text-[#F8F5F1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C] whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA, Theme Toggle & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle />

            <Link
              href="/#contact"
              aria-label="Start a Project with UR Tech Solutions"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-copper-gradient px-5 py-2.5 text-sm font-semibold text-[#0B0E23] shadow-[0_8px_24px_-6px_rgba(217,138,95,0.55)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F5F1]"
            >
              Start a Project

              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 stroke-[2.25]"
              />
            </Link>

            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              className="inline-flex md:hidden items-center justify-center rounded-xl border border-[#E8A87C]/25 bg-[#181D3D]/80 p-2.5 text-[#F8F5F1] transition-colors hover:border-[#E8A87C]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C]"
            >
              {mobileOpen ? (
                <X
                  aria-hidden="true"
                  className="h-5 w-5"
                />
              ) : (
                <Menu
                  aria-hidden="true"
                  className="h-5 w-5"
                />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen
          ? "max-h-96 opacity-100"
          : "max-h-0 opacity-0"
          }`}
      >
        <div className="border-t border-[#E8A87C]/15 bg-[#111633]/95 px-4 pb-6 pt-3 backdrop-blur-xl">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-label={link.ariaLabel}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#A6ADC8] transition-colors hover:bg-[#181D3D] hover:text-[#F8F5F1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A87C]"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/#contact"
              aria-label="Start a Project with UR Tech Solutions"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-copper-gradient px-5 py-3 text-base font-semibold text-[#0B0E23] shadow-[0_8px_24px_-6px_rgba(217,138,95,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F5F1]"
            >
              Start a Project

              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 stroke-[2.25]"
              />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}