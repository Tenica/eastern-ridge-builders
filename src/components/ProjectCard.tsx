import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/lib/data";

interface ProjectCardProps {
  project: ProjectItem;
  showDescription?: boolean;
}

const STATUS_STYLES: Record<ProjectItem["status"], string> = {
  Completed: "bg-emerald-950/85 text-emerald-200 border-emerald-400/30",
  "Practical Completion": "bg-[#142B3C]/90 text-sky-200 border-sky-300/30",
  "Under Construction": "bg-[#E58A32]/95 text-white border-white/20",
  "Handover Phase": "bg-[#252B30]/90 text-amber-200 border-amber-300/30",
};

export function ProjectCard({
  project,
  showDescription = false,
}: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-sm border border-[#E2E6EA] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#142B3C]/35 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E58A32]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#142B3C]">
        <Image
          src={project.heroImage}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0D1E2B]/85 via-[#0D1E2B]/20 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-sm bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#142B3C]">
            {project.category}
          </span>
          <span
            className={`inline-flex items-center rounded-sm border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm ${
              STATUS_STYLES[project.status]
            }`}
          >
            {project.status}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
              <MapPin className="h-3.5 w-3.5 text-[#E58A32]" aria-hidden="true" />
              {project.location}
            </p>
            <h3 className="mt-1 font-heading text-xl sm:text-2xl font-bold text-white">
              {project.name}
            </h3>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#E58A32] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      {showDescription && (
        <div className="flex flex-1 flex-col justify-between p-6">
          <p className="text-sm leading-relaxed text-[#252B30]/80">
            {project.summary}
          </p>
          <div className="mt-5 pt-4 border-t border-[#E2E6EA] flex items-center justify-between text-xs font-semibold text-[#142B3C]">
            <span>{project.area}</span>
            <span className="text-[#E58A32] group-hover:underline">
              View Case Study →
            </span>
          </div>
        </div>
      )}
    </Link>
  );
}
