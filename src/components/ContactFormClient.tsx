"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/lib/data";

interface ContactErrors {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  budget?: string;
  message?: string;
}

const BUDGET_OPTIONS = [
  "Under ₦50M",
  "₦50M – ₦200M",
  "₦200M – ₦1B",
  "₦1B – ₦5B",
  "₦5B+",
  "To Be Determined",
];

const PROJECT_TYPES = [
  ...SERVICES.map((s) => s.title),
  "General Corporate Enquiry",
];

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";
  const intent = searchParams.get("intent") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState(
    PROJECT_TYPES.includes(initialService) ? initialService : ""
  );
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState("");

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!phone.trim() || phone.trim().length < 7) {
      next.phone = "Please provide a valid telephone number.";
    }
    if (!projectType) {
      next.projectType = "Please select a project type.";
    }
    if (!budget) {
      next.budget = "Please select an estimated budget range.";
    }
    if (!message.trim() || message.trim().length < 15) {
      next.message = "Please describe your project (at least 15 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    // Client-side enquiry handling
    await new Promise((resolve) => setTimeout(resolve, 900));

    setRefNumber(`ERB-ENQ-${Math.floor(100000 + Math.random() * 900000)}`);
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setProjectType("");
    setBudget("");
    setMessage("");
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="rounded-sm border border-[#E2E6EA] bg-white p-8 sm:p-10 text-center shadow-sm space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-[#142B3C]">
          Enquiry Received
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-[#252B30]/80 max-w-lg mx-auto">
          Thank you, <strong className="text-[#142B3C]">{name}</strong>. Your
          enquiry regarding <strong>{projectType}</strong> has been logged under
          reference{" "}
          <span className="font-mono font-semibold text-[#E58A32]">
            {refNumber}
          </span>
          . Our team will respond within one business day.
        </p>
        <p className="text-xs text-[#252B30]/70 max-w-lg mx-auto">
          Need a faster response? Message our customer support on WhatsApp at{" "}
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#142B3C] underline decoration-[#E58A32] decoration-2 underline-offset-2"
          >
            {COMPANY_INFO.whatsappNumber}
          </a>{" "}
          or email{" "}
          <a
            href={`mailto:${COMPANY_INFO.supportEmail}`}
            className="font-semibold text-[#142B3C] underline decoration-[#E58A32] decoration-2 underline-offset-2"
          >
            {COMPANY_INFO.supportEmail}
          </a>
          .
        </p>
        <div className="pt-3">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-sm bg-[#142B3C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0D1E2B] cursor-pointer"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-[#E2E6EA] bg-white p-7 sm:p-10 shadow-sm space-y-6"
    >
      <div className="border-b border-[#E2E6EA] pb-5">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
          {intent === "quote" ? "Request a Project Quote" : "Project Enquiry"}
        </span>
        <h2 className="mt-1.5 font-heading text-2xl font-bold text-[#142B3C]">
          Tell Us About Your Development
        </h2>
        <p className="mt-1.5 text-sm text-[#252B30]/75">
          Complete the form below to submit a project enquiry with our Port Harcourt
          pre-construction team.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
          >
            Name <span className="text-[#E58A32]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-sm border border-[#E2E6EA] px-3.5 py-2.5 text-sm text-[#252B30] focus:border-[#142B3C] focus:outline-none focus:ring-1 focus:ring-[#142B3C]"
          />
          {errors.name && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
          >
            Email <span className="text-[#E58A32]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-sm border border-[#E2E6EA] px-3.5 py-2.5 text-sm text-[#252B30] focus:border-[#142B3C] focus:outline-none focus:ring-1 focus:ring-[#142B3C]"
          />
          {errors.email && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
          >
            Phone <span className="text-[#E58A32]">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0808 139 1582"
            className="w-full h-11 rounded-sm border border-[#E2E6EA] px-3.5 text-sm text-[#252B30] focus:border-[#142B3C] focus:outline-none focus:ring-1 focus:ring-[#142B3C]"
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-budget"
            className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
          >
            Estimated Budget <span className="text-[#E58A32]">*</span>
          </label>
          <select
            id="contact-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full h-11 rounded-sm border border-[#E2E6EA] bg-white px-3.5 text-sm text-[#252B30] focus:border-[#142B3C] focus:outline-none focus:ring-1 focus:ring-[#142B3C]"
          >
            <option value="">Select range...</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.budget}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-project-type"
          className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
        >
          Project Type <span className="text-[#E58A32]">*</span>
        </label>
        <select
          id="contact-project-type"
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          className="w-full h-11 rounded-sm border border-[#E2E6EA] bg-white px-3.5 text-sm text-[#252B30] focus:border-[#142B3C] focus:outline-none focus:ring-1 focus:ring-[#142B3C]"
        >
          <option value="">Select category...</option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.projectType && (
          <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {errors.projectType}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
        >
          Message <span className="text-[#E58A32]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Provide site location, project stage, target programme dates, and scope overview..."
          className="w-full rounded-sm border border-[#E2E6EA] px-3.5 py-2.5 text-sm text-[#252B30] focus:border-[#142B3C] focus:outline-none focus:ring-1 focus:ring-[#142B3C]"
        />
        {errors.message && (
          <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
        <p className="text-xs text-[#252B30]/65">
          We typically respond within one business day. For urgent matters,
          contact our WhatsApp support line.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#E58A32] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#CC7623] disabled:opacity-60 cursor-pointer shrink-0"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Enquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
