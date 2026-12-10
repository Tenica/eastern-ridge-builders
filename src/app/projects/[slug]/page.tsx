import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { CtaBanner } from "@/components/CtaBanner";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.name,
    description: `${project.name} (${project.location}) — ${project.summary}`,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) notFound();

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-[#0D1E2B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={project.heroImage}
            alt={project.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0D1E2B] via-[#142B3C]/75 to-[#0D1E2B]/70"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-[#E58A32] transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to All Projects
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center rounded-sm bg-[#E58A32] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {project.category}
            </span>
            <span className="inline-flex items-center rounded-sm border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
              {project.status}
            </span>
            <span className="inline-flex items-center rounded-sm border border-white/15 bg-[#142B3C]/80 px-3 py-1 text-xs text-slate-300">
              African Case Study
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-4xl">
            {project.name}
          </h1>

          <p className="mt-4 inline-flex items-center gap-2 text-sm sm:text-base text-slate-200">
            <MapPin className="h-4 w-4 text-[#E58A32]" aria-hidden="true" />
            {project.location}
          </p>
        </div>
      </section>

      {/* Project Key Specs Strip */}
      <section className="bg-[#142B3C] text-white border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Gross Internal Area
              </dt>
              <dd className="mt-1 font-heading text-lg font-bold text-white">
                {project.area}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Indicative Value
              </dt>
              <dd className="mt-1 font-heading text-lg font-bold text-[#E58A32]">
                {project.value}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Programme Year
              </dt>
              <dd className="mt-1 font-heading text-lg font-bold text-white">
                {project.year}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Client Sector
              </dt>
              <dd className="mt-1 font-heading text-sm sm:text-base font-semibold text-slate-200">
                {project.clientType}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Project Overview & Scope */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
                01. Project Overview
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-[#142B3C]">
                Architectural Context &amp; Delivery Brief
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#252B30]/85">
                {project.overview}
              </p>
            </div>

            <div className="lg:col-span-6 rounded-sm border border-[#E2E6EA] bg-[#F5F6F7] p-7">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
                02. Scope of Works
              </span>
              <h3 className="mt-2 font-heading text-xl font-bold text-[#142B3C]">
                Key Contracting &amp; Engineering Packages
              </h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#252B30]/85">
                {project.scope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-[#E58A32] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Challenges & Solutions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-sm border border-[#E2E6EA] bg-white p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#142B3C] text-[#E58A32]">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E58A32]">
                    03. Site &amp; Technical Constraints
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#142B3C]">
                    Project Challenges
                  </h3>
                </div>
              </div>
              <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#252B30]/85">
                {project.challenges.map((ch) => (
                  <li key={ch} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#142B3C] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-[#142B3C]/20 bg-[#142B3C] text-white p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#E58A32] text-white">
                  <Lightbulb className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E58A32]">
                    04. Engineered Execution
                  </span>
                  <h3 className="font-heading text-xl font-bold text-white">
                    Execution Solutions
                  </h3>
                </div>
              </div>
              <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-200">
                {project.solutions.map((sol) => (
                  <li key={sol} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-[#E58A32] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Project Gallery */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
              05. Visual Record
            </span>
            <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-[#142B3C]">
              Project Gallery
            </h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.gallery.map((photo, idx) => (
                <figure
                  key={`${photo.src}-${idx}`}
                  className="overflow-hidden rounded-sm border border-[#E2E6EA] bg-[#F5F6F7]"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#142B3C]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="p-4 text-xs leading-relaxed text-[#252B30]/80">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="pt-8 border-t border-[#E2E6EA] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B3C] hover:text-[#E58A32] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Portfolio Projects
            </Link>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 rounded-sm bg-[#F5F6F7] border border-[#E2E6EA] px-5 py-3 text-sm font-semibold text-[#142B3C] hover:border-[#E58A32] hover:text-[#E58A32] transition-colors"
            >
              Next Project: {nextProject.name}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
