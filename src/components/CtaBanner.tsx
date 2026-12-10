import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  headline?: string;
  text?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function CtaBanner({
  headline = "Have a Project in Mind?",
  text = "Let's discuss how Eastern Ridge Builders Construction Company can bring your vision to life.",
  buttonLabel = "Get in Touch",
  buttonHref = "/contact",
}: CtaBannerProps) {
  return (
    <section className="relative bg-[#142B3C] text-white overflow-hidden">
      <div
        className="absolute inset-0 bg-architectural-grid-dark opacity-70"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 border-l-4 border-[#E58A32] pl-6 sm:pl-8">
          <div className="max-w-2xl">
            <span className="block text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32] mb-2">
              Project Enquiries
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {headline}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
              {text}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href={buttonHref}
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#E58A32] px-7 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#CC7623] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#142B3C]"
            >
              {buttonLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
