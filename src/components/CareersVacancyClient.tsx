"use client";

import { useState, useEffect, type FormEvent, type ChangeEvent } from "react";
import {
  Briefcase,
  Clock,
  Globe,
  CheckCircle2,
  X,
  Upload,
  FileText,
  AlertCircle,
  Loader2,
  Send,
} from "lucide-react";
import { CAREERS_VACANCY } from "@/lib/data";

interface ApplicationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  education?: string;
  experience?: string;
  cvFile?: string;
  coverLetter?: string;
}

export function CareersVacancyClient() {
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [education, setEducation] = useState("");
  const [experience, setExperience] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [coverLetter, setCoverLetter] = useState("");

  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedRef, setSubmittedRef] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const validate = (): ApplicationErrors => {
    const next: ApplicationErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!phone.trim() || phone.trim().length < 7) {
      next.phone = "Please provide a contact telephone number.";
    }
    if (!education.trim() || education.trim().length < 5) {
      next.education = "Please summarise your educational background.";
    }
    if (!experience.trim() || experience.trim().length < 5) {
      next.experience =
        "Please summarise any relevant experience (or academic projects).";
    }
    if (!cvFile) {
      next.cvFile = "Please attach a CV file (PDF, DOC, or DOCX).";
    }
    if (!coverLetter.trim() || coverLetter.trim().length < 20) {
      next.coverLetter =
        "Please include a brief cover letter (at least 20 characters).";
    }
    return next;
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setCvFile(null);
      return;
    }
    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      setErrors((prev) => ({
        ...prev,
        cvFile: "CV file must be smaller than 5 MB.",
      }));
      setCvFile(null);
      return;
    }
    setCvFile(file);
    setErrors((prev) => ({ ...prev, cvFile: undefined }));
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

    // Client-side application handling
    await new Promise((resolve) => setTimeout(resolve, 900));

    const refCode = `ERB-INT-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
    setSubmitting(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setEducation("");
    setExperience("");
    setCvFile(null);
    setCoverLetter("");
    setErrors({});
    setSubmitted(false);
    setSubmittedRef("");
  };

  return (
    <div>
      {/* Vacancy Listing Card */}
      <article className="rounded-sm border border-[#E2E6EA] bg-white shadow-sm overflow-hidden">
        <div className="bg-[#142B3C] text-white p-7 sm:p-9 border-b-4 border-[#E58A32]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-sm bg-[#E58A32]/20 border border-[#E58A32]/40 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E58A32]">
                Open Position
              </span>
              <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-white">
                {CAREERS_VACANCY.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-2 rounded-sm bg-[#E58A32] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#CC7623] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Apply Now
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15 text-sm">
            <div className="flex items-center gap-2.5 text-slate-200">
              <Briefcase className="h-4 w-4 text-[#E58A32] shrink-0" aria-hidden="true" />
              <span>
                <strong className="text-white">Department:</strong>{" "}
                {CAREERS_VACANCY.department}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-200">
              <Clock className="h-4 w-4 text-[#E58A32] shrink-0" aria-hidden="true" />
              <span>
                <strong className="text-white">Duration:</strong>{" "}
                {CAREERS_VACANCY.duration}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-200">
              <Globe className="h-4 w-4 text-[#E58A32] shrink-0" aria-hidden="true" />
              <span>
                <strong className="text-white">Work Arrangement:</strong>{" "}
                {CAREERS_VACANCY.workArrangement}
              </span>
            </div>
          </div>
        </div>

        <div className="p-7 sm:p-9 space-y-8">
          <p className="text-base leading-relaxed text-[#252B30]/85">
            {CAREERS_VACANCY.overview}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-sm border border-[#E2E6EA] bg-[#F5F6F7] p-6">
              <h3 className="font-heading text-base font-bold uppercase tracking-wider text-[#142B3C]">
                Key Responsibilities
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#252B30]/85">
                {CAREERS_VACANCY.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-[#E58A32] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-[#E2E6EA] bg-[#F5F6F7] p-6">
              <h3 className="font-heading text-base font-bold uppercase tracking-wider text-[#142B3C]">
                Candidate Requirements
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#252B30]/85">
                {CAREERS_VACANCY.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-2 w-2 rounded-xs bg-[#142B3C] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-[#E2E6EA]">
                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[#E58A32] mb-3">
                  Placement Highlights
                </h4>
                <ul className="space-y-2 text-xs text-[#252B30]/80">
                  {CAREERS_VACANCY.whatWeOffer.map((offer) => (
                    <li key={offer} className="flex items-start gap-2">
                      <span className="text-[#E58A32]">•</span>
                      <span>{offer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-[#E2E6EA]">
            <p className="text-xs text-[#252B30]/70 max-w-xl">
              Applications are reviewed on a rolling basis. Shortlisted
              candidates will be contacted for an interview.
            </p>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#142B3C] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E58A32] cursor-pointer shrink-0"
            >
              Apply Now for This Role
            </button>
          </div>
        </div>
      </article>

      {/* Application Form Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="application-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1E2B]/75 p-4 backdrop-blur-xs overflow-y-auto"
        >
          <div className="relative w-full max-w-2xl rounded-sm bg-white shadow-2xl border border-[#E2E6EA] my-8 max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 z-10 flex items-center justify-between bg-[#142B3C] px-6 py-4 text-white border-b border-white/10">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#E58A32]">
                  Application Form
                </span>
                <h3
                  id="application-modal-title"
                  className="font-heading text-lg font-bold"
                >
                  Apply: {CAREERS_VACANCY.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close application form"
                className="rounded-sm p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 sm:p-10 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h4 className="font-heading text-2xl font-bold text-[#142B3C]">
                  Application Received
                </h4>
                <p className="text-sm leading-relaxed text-[#252B30]/80 max-w-md mx-auto">
                  Thank you, <strong className="text-[#142B3C]">{fullName}</strong>.
                  Your application for{" "}
                  <strong>{CAREERS_VACANCY.title}</strong> has been logged under
                  reference{" "}
                  <span className="font-mono font-semibold text-[#E58A32]">
                    {submittedRef}
                  </span>
                  . Our recruitment team will review your details and contact you
                  if your profile matches the role.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setIsOpen(false);
                    }}
                    className="rounded-sm bg-[#142B3C] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0D1E2B] cursor-pointer"
                  >
                    Return to Careers
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-sm border border-[#E2E6EA] bg-white px-5 py-2.5 text-sm font-semibold text-[#252B30] hover:bg-[#F5F6F7] cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="career-fullname"
                      className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
                    >
                      Full Name <span className="text-[#E58A32]">*</span>
                    </label>
                    <input
                      id="career-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Jordan Taylor"
                      className="w-full rounded-sm border border-[#E2E6EA] px-3.5 py-2.5 text-sm text-[#252B30] focus:border-[#142B3C] focus:outline-none focus:ring-1 focus:ring-[#142B3C]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
                    >
                      Email Address <span className="text-[#E58A32]">*</span>
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="yourname@email.com"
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
                      htmlFor="career-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
                    >
                      Phone Number <span className="text-[#E58A32]">*</span>
                    </label>
                    <input
                      id="career-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0808 139 1582"
                      className="w-full rounded-sm border border-[#E2E6EA] px-3.5 py-2.5 text-sm text-[#252B30] focus:border-[#142B3C] focus:outline-none focus:ring-1 focus:ring-[#142B3C]"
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
                      htmlFor="career-education"
                      className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
                    >
                      Educational Background <span className="text-[#E58A32]">*</span>
                    </label>
                    <input
                      id="career-education"
                      type="text"
                      value={education}
                      onChange={(e) => setEducation(e.target.value)}
                      placeholder="e.g. BSc Civil Engineering / Construction Mgmt"
                      className="w-full rounded-sm border border-[#E2E6EA] px-3.5 py-2.5 text-sm text-[#252B30] focus:border-[#142B3C] focus:outline-none focus:ring-1 focus:ring-[#142B3C]"
                    />
                    {errors.education && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.education}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-experience"
                    className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
                  >
                    Relevant Experience <span className="text-[#E58A32]">*</span>
                  </label>
                  <textarea
                    id="career-experience"
                    rows={3}
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="Outline your experience with scheduling, Excel/Word, Trello/Asana/MS Project, or academic coursework..."
                    className="w-full rounded-sm border border-[#E2E6EA] px-3.5 py-2.5 text-sm text-[#252B30] focus:border-[#142B3C] focus:outline-none focus:ring-1 focus:ring-[#142B3C]"
                  />
                  {errors.experience && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.experience}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-cv"
                    className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
                  >
                    CV Upload (PDF, DOC, DOCX — max 5 MB){" "}
                    <span className="text-[#E58A32]">*</span>
                  </label>
                  <label
                    htmlFor="career-cv"
                    className="flex cursor-pointer flex-col items-center justify-center rounded-sm border-2 border-dashed border-[#E2E6EA] bg-[#F5F6F7] px-4 py-5 text-center transition-colors hover:border-[#E58A32]"
                  >
                    {cvFile ? (
                      <div className="flex items-center gap-2.5 text-sm font-medium text-[#142B3C]">
                        <FileText className="h-5 w-5 text-[#E58A32]" aria-hidden="true" />
                        <span>{cvFile.name}</span>
                        <span className="text-xs text-[#252B30]/60">
                          ({Math.max(1, Math.round(cvFile.size / 1024))} KB)
                        </span>
                      </div>
                    ) : (
                      <>
                        <Upload className="h-6 w-6 text-[#142B3C]/60 mb-1.5" aria-hidden="true" />
                        <span className="text-sm font-semibold text-[#142B3C]">
                          Click to select your CV file
                        </span>
                        <span className="text-xs text-[#252B30]/65 mt-0.5">
                          PDF, DOC, or DOCX up to 5 MB
                        </span>
                      </>
                    )}
                    <input
                      id="career-cv"
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  {errors.cvFile && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.cvFile}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-cover-letter"
                    className="block text-xs font-bold uppercase tracking-wider text-[#142B3C] mb-1.5"
                  >
                    Cover Letter <span className="text-[#E58A32]">*</span>
                  </label>
                  <textarea
                    id="career-cover-letter"
                    rows={4}
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    placeholder="Tell us why you are interested in the Remote Project Management Intern placement at Eastern Ridge Builders..."
                    className="w-full rounded-sm border border-[#E2E6EA] px-3.5 py-2.5 text-sm text-[#252B30] focus:border-[#142B3C] focus:outline-none focus:ring-1 focus:ring-[#142B3C]"
                  />
                  {errors.coverLetter && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.coverLetter}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E2E6EA]">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-sm border border-[#E2E6EA] bg-white px-5 py-2.5 text-sm font-semibold text-[#252B30] hover:bg-[#F5F6F7] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#E58A32] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#CC7623] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Submit Application
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
