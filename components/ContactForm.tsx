"use client";

import { useState, type FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import {
  Mail,
  Phone,
  Clock,
  Shield,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
} from "lucide-react";
import { getFirebaseDb } from "@/lib/firebase";
import ScrollReveal from "./ScrollReveal";

const SERVICE_OPTIONS = [
  "AI Website Development",
  "Software Development",
  "ERP Development",
  "Custom Software Development",
  "AI Workflows",
  "AI Automations",
  "AI Agent Development",
  "Other",
] as const;

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  budgetTimeline: string;
  details: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  details?: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "ERP Development",
  budgetTimeline: "",
  details: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const digitsOnly = form.phone.replace(/\D/g, "");
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!form.service) {
      nextErrors.service = "Please select a service.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const db = getFirebaseDb();
    if (!db) {
      setSubmitError(
        "Our inquiry form is temporarily unavailable. Please contact us directly by email or phone."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const docRef = await addDoc(collection(db, "inquiries"), {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.service,
        ...(form.budgetTimeline.trim()
          ? { budgetTimeline: form.budgetTimeline.trim() }
          : {}),
        details: form.details.trim(),
        createdAt: serverTimestamp(),
        status: "new",
      });

      setSubmittedId(docRef.id);
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      console.error("Error submitting inquiry to Firestore:", err);
      setSubmitError(
        "We could not submit your inquiry right now. Please verify your connection or reach out directly via email or WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    "mt-1.5 w-full rounded-xl border bg-[#0B0E23]/80 px-3.5 sm:px-4 py-3 text-base sm:text-sm text-[#F8F5F1] placeholder-[#A6ADC8]/55 transition-colors focus:outline-none focus:ring-2 focus:ring-[#E8A87C]/70";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#111633]/75 border-t border-white/5 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-72 w-full max-w-[36rem] rounded-full bg-[#3B1E6D]/30 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E8A87C]">
              Start a Project
            </span>
            <h2 id="contact-heading" className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl">
              Request a Custom Software{" "}
              <span className="text-copper-gradient">Development Consultation</span>
            </h2>
            <p className="mt-4 text-base text-[#A6ADC8] sm:text-lg">
              Discuss your ERP software, website development, custom web application or AI automation requirements with UR Tech Solutions. We serve businesses in Pune and Jalgaon and can help plan a solution for your needs.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 sm:mt-14 grid gap-6 sm:gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Contact Info & Trust Highlights */}
          <ScrollReveal className="lg:col-span-5 space-y-6 min-w-0">
            <div className="glass-card rounded-2xl p-5 sm:p-8 space-y-5 sm:space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#F8F5F1]">
                  Contact Our Software Development Team
                </h3>
                <p className="mt-2 text-sm text-[#A6ADC8]">
                  Contact us directly to discuss your software requirements, project scope and estimated development cost.
                </p>
              </div>

              <div className="space-y-3.5 sm:space-y-4">
                <a
                  href="mailto:info@urtechsolutions.in"
                  className="flex items-start gap-3 sm:gap-4 rounded-xl border border-white/10 bg-[#0B0E23]/65 p-3.5 sm:p-4 transition-colors hover:border-[#E8A87C]/45"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D98A5F]/15 text-[#E8A87C]">
                    <Mail aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A6ADC8]">
                      Email Us
                    </p>
                    <p className="mt-0.5 break-all text-sm font-semibold text-[#F8F5F1]">
                      info@urtechsolutions.in
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+917841095520"
                  className="flex items-start gap-3 sm:gap-4 rounded-xl border border-white/10 bg-[#0B0E23]/65 p-3.5 sm:p-4 transition-colors hover:border-[#E8A87C]/45"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D98A5F]/15 text-[#E8A87C]">
                    <Phone aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A6ADC8]">
                      Call Us
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#F8F5F1]">
                      +91 7841095520
                    </p>
                  </div>
                </a>

                <a
                  href="https://wa.me/917841095520"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 sm:gap-4 rounded-xl border border-white/10 bg-[#0B0E23]/65 p-3.5 sm:p-4 transition-colors hover:border-[#E8A87C]/45"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D98A5F]/15 text-[#E8A87C]">
                    <Phone aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A6ADC8]">WhatsApp Us</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#F8F5F1]">Chat about your project</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 sm:gap-4 rounded-xl border border-white/10 bg-[#0B0E23]/65 p-3.5 sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D98A5F]/15 text-[#E8A87C]">
                    <Clock aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A6ADC8]">
                      Business Hours
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#F8F5F1]">
                      Mon – Sat, 10:00 AM – 07:00 PM IST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 rounded-xl border border-white/10 bg-[#0B0E23]/65 p-3.5 sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D98A5F]/15 text-[#E8A87C]">
                    <MapPin aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A6ADC8]">
                      Service Areas
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#F8F5F1]">
                      Jalgaon &amp; Pune, Maharashtra, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5 space-y-2.5">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F8F5F1]/90">
                  <Shield aria-hidden="true" className="h-4 w-4 text-[#E8A87C] shrink-0" />
                  <span>NDA-friendly discovery &amp; code ownership as agreed</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F8F5F1]/90">
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-[#E8A87C] shrink-0" />
                  <span>Project inquiries reviewed during business hours</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Firestore-Backed Inquiry Form */}
          <ScrollReveal delayMs={100} className="lg:col-span-7 min-w-0">
            <div className="glass-card rounded-2xl p-5 sm:p-8">
              {submittedId ? (
                <div
                  role="status"
                  className="py-10 text-center space-y-5"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.25)]">
                    <CheckCircle2 aria-hidden="true" className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#F8F5F1]">
                      Project Inquiry Received
                    </h3>
                    <p className="mt-2 mx-auto max-w-md text-sm text-[#A6ADC8] leading-relaxed">
                      Thank you for reaching out to{" "}
                      <span className="text-[#F8F5F1] font-medium">
                        UR Tech Solutions
                      </span>
                      . Your inquiry has been received and our solution
                      architects will connect with you shortly.
                    </p>
                    <p className="mt-3 font-mono text-xs text-[#E8A87C]">
                      Reference ID: {submittedId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="inline-flex items-center justify-center rounded-xl border border-[#E8A87C]/35 bg-[#0B0E23] px-5 py-2.5 text-sm font-semibold text-[#E8A87C] transition-colors hover:bg-copper-gradient hover:text-[#0B0E23]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Software development project inquiry" aria-busy={isSubmitting} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-medium text-[#F8F5F1]"
                      >
                        Full Name <span className="text-[#E8A87C]">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g., Aarav Sharma"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "inquiry-name-error" : undefined}
                        required
                        className={`${inputBaseClass} ${errors.name
                          ? "border-rose-400/70"
                          : "border-white/15 focus:border-[#E8A87C]"
                          }`}
                      />
                      {errors.name && (
                        <p id="inquiry-name-error" className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-sm font-medium text-[#F8F5F1]"
                      >
                        Email Address <span className="text-[#E8A87C]">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email)
                            setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "inquiry-email-error" : undefined}
                        required
                        className={`${inputBaseClass} ${errors.email
                          ? "border-rose-400/70"
                          : "border-white/15 focus:border-[#E8A87C]"
                          }`}
                      />
                      {errors.email && (
                        <p id="inquiry-email-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Phone / WhatsApp */}
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-sm font-medium text-[#F8F5F1]"
                      >
                        Phone / WhatsApp Number{" "}
                        <span className="text-[#E8A87C]">*</span>
                      </label>
                      <input
                        id="inquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone)
                            setErrors({ ...errors, phone: undefined });
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "inquiry-phone-error" : undefined}
                        required
                        className={`${inputBaseClass} ${errors.phone
                          ? "border-rose-400/70"
                          : "border-white/15 focus:border-[#E8A87C]"
                          }`}
                      />
                      {errors.phone && (
                        <p id="inquiry-phone-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Service Needed */}
                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-sm font-medium text-[#F8F5F1]"
                      >
                        Service Needed <span className="text-[#E8A87C]">*</span>
                      </label>
                      <select
                        id="inquiry-service"
                        name="service"
                        required
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? "inquiry-service-error" : undefined}
                        value={form.service}
                        onChange={(e) =>
                          setForm({ ...form, service: e.target.value })
                        }
                        className={`${inputBaseClass} border-white/15 focus:border-[#E8A87C]`}
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-[#0B0E23] text-[#F8F5F1]"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p id="inquiry-service-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Budget / Timeline (Optional) */}
                  <div>
                    <label
                      htmlFor="inquiry-budget"
                      className="block text-sm font-medium text-[#F8F5F1]"
                    >
                      Project Budget / Timeline{" "}
                      <span className="text-xs font-normal text-[#A6ADC8]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="inquiry-budget"
                      name="budgetTimeline"
                      type="text"
                      placeholder="e.g., Launch in 6–8 weeks, flexible budget"
                      value={form.budgetTimeline}
                      onChange={(e) =>
                        setForm({ ...form, budgetTimeline: e.target.value })
                      }
                      className={`${inputBaseClass} border-white/15 focus:border-[#E8A87C]`}
                    />
                  </div>

                  {/* Project Details / Problem Statement */}
                  <div>
                    <label
                      htmlFor="inquiry-details"
                      className="block text-sm font-medium text-[#F8F5F1]"
                    >
                      Project Details / Problem Statement{" "}
                      <span className="text-xs font-normal text-[#A6ADC8]">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                      id="inquiry-details"
                      name="details"
                      rows={4}
                      placeholder="Describe the workflow bottleneck, system requirements, or product idea you'd like to build..."
                      value={form.details}
                      onChange={(e) => {
                        setForm({ ...form, details: e.target.value });
                        if (errors.details)
                          setErrors({ ...errors, details: undefined });
                      }}
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={errors.details ? "inquiry-details-error" : undefined}
                      className={`${inputBaseClass} resize-y ${errors.details
                        ? "border-rose-400/70"
                        : "border-white/15 focus:border-[#E8A87C]"
                        }`}
                    />
                    {errors.details && (
                      <p id="inquiry-details-error" className="mt-1.5 text-xs text-rose-300">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <p className="text-xs leading-relaxed text-[#A6ADC8]">
                    We will use your contact details to respond to your project inquiry. Please do not include passwords or confidential information.
                  </p>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-rose-400/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                    >
                      <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-copper-gradient px-6 py-3.5 text-base font-bold text-[#0B0E23] shadow-[0_12px_30px_-8px_rgba(217,138,95,0.6)] transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F5F1]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
                        Submitting Inquiry...
                      </>
                    ) : (
                      <>
                        Request a Project Consultation
                        <Send aria-hidden="true" className="h-4 w-4 stroke-[2.25]" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
