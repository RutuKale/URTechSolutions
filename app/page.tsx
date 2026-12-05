import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Solutions from "@/components/Solutions";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E23] text-[#F8F5F1] overflow-x-clip">
      <Navbar />
      <main className="flex-1 overflow-x-clip">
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
