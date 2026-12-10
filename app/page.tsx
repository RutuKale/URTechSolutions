import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Solutions from "@/components/Solutions";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

// Homepage SEO Metadata
export const metadata: Metadata = {
  title: "Custom Software Development Company in India",

  description:
    "UR Tech Solutions delivers custom software development, professional website development, scalable web applications, ERP systems and business automation solutions for businesses in India.",

  // Preferred Homepage URL
  alternates: {
    canonical: "/",
  },

  // Social Media SEO
  openGraph: {
    title:
      "Custom Software Development Company | UR Tech Solutions",

    description:
      "Transform your business with custom software solutions, professional websites, ERP systems, web applications and business process automation services.",

    url: "https://urtechsolutions.in/",
    siteName: "UR Tech Solutions",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "UR Tech Solutions - Custom Software Development, ERP and Web Development Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Custom Software Development Company | UR Tech Solutions",

    description:
      "Custom software, website development, ERP systems, web applications and business automation solutions.",

    images: ["/og-image.svg"],
  },
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E23] text-[#F8F5F1] overflow-x-clip">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 overflow-x-clip"
      >
        <Hero />
        <Services />
        <Projects />
        <Solutions />
        <Process />
        <WhyUs />
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}