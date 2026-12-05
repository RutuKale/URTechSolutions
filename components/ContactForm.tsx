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
  "Custom ERP Solution",
  "Website Development",
  "Business System",
  "Web/Mobile Application",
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
  service: "Custom ERP Solution",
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
    if (digitsOnly.length < 7) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!form.service) {
      nextErrors.service = "Please select a service.";
    }
    if (form.details.trim().length < 15) {
      nextErrors.details =
        "Please share at least a brief description of your project or problem (15+ characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const db = getFirebaseDb();
    if (!db) {
      setSubmitError(
        "Firebase is not configured yet. Please set your NEXT_PUBLIC_FIREBASE_* keys in .env.local to store inquiries in Firestore."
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
      className="relative overflow-hidden py-14 sm:py-20 lg:py-28 bg-[#111633]/75 border-t border-white/5"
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
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#F8F5F1] sm:text-4xl">
              Let&apos;s Engineer Your{" "}
              <span className="text-copper-gradient">Next System</span>
            </h2>
            <p className="mt-4 text-base text-[#A6ADC8] sm:text-lg">
              Tell us about the operational challenge you want to solve. We&apos;ll
              review your requirements and follow up with a clear roadmap.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 sm:mt-14 grid gap-6 sm:gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Contact Info & Trust Highlights */}
          <ScrollReveal className="lg:col-span-5 space-y-6 min-w-0">
            <div className="glass-card rounded-2xl p-5 sm:p-8 space-y-5 sm:space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#F8F5F1]">
                  Direct Consultation Channels
                </h3>
                <p className="mt-2 text-sm text-[#A6ADC8]">
                  Prefer a quick discussion before scoping? Reach our engineering
                  team directly.
                </p>
              </div>

              <div className="space-y-3.5 sm:space-y-4">
                <a
                  href="mailto:hello@urtechsolutions.com"
                  className="flex items-start gap-3 sm:gap-4 rounded-xl border border-white/10 bg-[#0B0E23]/65 p-3.5 sm:p-4 transition-colors hover:border-[#E8A87C]/45"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D98A5F]/15 text-[#E8A87C]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A6ADC8]">
                      Email Us
                    </p>
                    <p className="mt-0.5 break-all text-sm font-semibold text-[#F8F5F1]">
                      hello@urtechsolutions.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+919876543210"
                  className="flex items-start gap-3 sm:gap-4 rounded-xl border border-white/10 bg-[#0B0E23]/65 p-3.5 sm:p-4 transition-colors hover:border-[#E8A87C]/45"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D98A5F]/15 text-[#E8A87C]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A6ADC8]">
                      Phone / WhatsApp
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#F8F5F1]">
                      +91 98765 43210
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 sm:gap-4 rounded-xl border border-white/10 bg-[#0B0E23]/65 p-3.5 sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D98A5F]/15 text-[#E8A87C]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A6ADC8]">
                      Business Hours
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#F8F5F1]">
                      Mon – Sat, 9:30 AM – 7:00 PM IST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 rounded-xl border border-white/10 bg-[#0B0E23]/65 p-3.5 sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D98A5F]/15 text-[#E8A87C]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#A6ADC8]">
                      Delivery Reach
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#F8F5F1]">
                      India &amp; Global Remote Engineering
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5 space-y-2.5">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F8F5F1]/90">
                  <Shield className="h-4 w-4 text-[#E8A87C] shrink-0" />
                  <span>NDA-friendly discovery &amp; full code ownership</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F8F5F1]/90">
                  <CheckCircle2 className="h-4 w-4 text-[#E8A87C] shrink-0" />
                  <span>Response guaranteed within 1 business day</span>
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
                    <CheckCircle2 className="h-8 w-8" />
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
                      . Your inquiry has been securely logged and our solution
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
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
                        className={`${inputBaseClass} ${
                          errors.name
                            ? "border-rose-400/70"
                            : "border-white/15 focus:border-[#E8A87C]"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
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
                        className={`${inputBaseClass} ${
                          errors.email
                            ? "border-rose-400/70"
                            : "border-white/15 focus:border-[#E8A87C]"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-300">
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
                        className={`${inputBaseClass} ${
                          errors.phone
                            ? "border-rose-400/70"
                            : "border-white/15 focus:border-[#E8A87C]"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-rose-300">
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
                        <p className="mt-1.5 text-xs text-rose-300">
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
                      <span className="text-[#E8A87C]">*</span>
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
                      className={`${inputBaseClass} resize-y ${
                        errors.details
                          ? "border-rose-400/70"
                          : "border-white/15 focus:border-[#E8A87C]"
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-xs text-rose-300">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-rose-400/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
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
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Submitting Inquiry...
                      </>
                    ) : (
                      <>
                        Send Project Inquiry
                        <Send className="h-4 w-4 stroke-[2.25]" />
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
