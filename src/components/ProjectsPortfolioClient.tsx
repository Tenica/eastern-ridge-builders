"use client";

import { useState, useMemo } from "react";
import { Building2, Filter } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Residential",
  "Commercial",
  "Infrastructure",
  "Renovation & Refurbishment",
];

export function ProjectsPortfolioClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: PROJECTS.length };
    for (const cat of CATEGORIES) {
      if (cat !== "All") {
        map[cat] = PROJECTS.filter((p) => p.category === cat).length;
      }
    }
    return map;
  }, []);

  return (
    <div>
      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-8 border-b border-[#E2E6EA]">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#252B30]/60 mr-2">
            <Filter className="h-3.5 w-3.5 text-[#E58A32]" aria-hidden="true" />
            Category:
          </span>
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-sm px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E58A32] ${
                  active
                    ? "bg-[#142B3C] text-white shadow-sm"
                    : "bg-[#F5F6F7] text-[#252B30] border border-[#E2E6EA] hover:border-[#142B3C]/40"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-xs px-1.5 py-0.5 text-[11px] ${
                    active
                      ? "bg-[#E58A32] text-white"
                      : "bg-white text-[#252B30]/70"
                  }`}
                >
                  {counts[category]}
                </span>
              </button>
            );
          })}
        </div>

        <p className="inline-flex items-center gap-2 text-xs font-medium text-[#252B30]/70">
          <Building2 className="h-4 w-4 text-[#E58A32]" aria-hidden="true" />
          Showing {filteredProjects.length} of {PROJECTS.length} projects
        </p>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="py-16 text-center rounded-sm border border-[#E2E6EA] bg-[#F5F6F7] mt-10">
          <p className="font-heading text-lg font-bold text-[#142B3C]">
            No projects match this filter
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="mt-4 inline-flex items-center rounded-sm bg-[#E58A32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#CC7623]"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} showDescription />
          ))}
        </div>
      )}
    </div>
  );
}
