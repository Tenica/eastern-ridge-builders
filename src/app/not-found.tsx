import Link from "next/link";
import { ArrowLeft, Building2 } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-28 bg-[#F5F6F7] flex-1 flex items-center">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm bg-[#142B3C] text-[#E58A32] mb-6">
          <Building2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
          Error 404
        </span>
        <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#142B3C]">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-[#252B30]/80 leading-relaxed">
          The page or project case study you requested could not be located.
          Return to the Eastern Ridge Builders Construction Company homepage or browse our project
          portfolio.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-[#142B3C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0D1E2B] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-sm border border-[#E2E6EA] bg-white px-6 py-3 text-sm font-semibold text-[#142B3C] hover:border-[#E58A32] transition-colors"
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
