import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/lib/data";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-[#E2E6EA] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#142B3C]/30 hover:shadow-lg">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#142B3C]">
        <Image
          src={service.heroImage}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0D1E2B]/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute top-3.5 left-3.5 inline-flex items-center rounded-sm bg-[#142B3C]/90 px-2.5 py-1 text-[11px] font-bold tracking-[0.14em] text-white backdrop-blur-sm">
          {numberLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-bold text-[#142B3C] group-hover:text-[#E58A32] transition-colors">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#252B30]/80">
          {service.summary}
        </p>

        <div className="mt-6 pt-4 border-t border-[#E2E6EA]">
          <Link
            href={`/services#${service.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B3C] transition-colors group-hover:text-[#E58A32]"
          >
            Learn More
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
