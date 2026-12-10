import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  breadcrumbs: { label: string; href?: string }[];
}

export function PageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#142B3C] text-white border-b border-white/10">
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0D1E2B]/95 via-[#142B3C]/85 to-[#142B3C]/65"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-18 sm:py-24">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className="h-3.5 w-3.5 text-[#E58A32]"
                    aria-hidden="true"
                  />
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-white transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white font-semibold" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32] mb-3">
            <span className="h-[2px] w-6 bg-[#E58A32]" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]">
            {title}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
