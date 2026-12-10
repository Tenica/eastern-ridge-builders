import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  ShieldCheck,
  Leaf,
  Clock,
  Users,
  ChevronDown,
  CheckCircle2,
  Quote,
} from "lucide-react";
import {
  COMPANY_STATS,
  SERVICES,
  PROJECTS,
  WHY_CHOOSE_US,
  PROCESS_STAGES,
  TESTIMONIALS,
} from "@/lib/data";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBanner } from "@/components/CtaBanner";

const WHY_ICONS = {
  award: Award,
  barChart: BarChart3,
  shieldCheck: ShieldCheck,
  leaf: Leaf,
  clock: Clock,
  users: Users,
} as const;

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative min-h-[82vh] flex items-center bg-[#0D1E2B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-commercial.jpg"
            alt="Aerial view of Kigali Convention Centre and the surrounding African city skyline"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0D1E2B]/95 via-[#142B3C]/80 to-[#142B3C]/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0D1E2B]/80 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-sm border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-100 backdrop-blur-sm mb-6">
              <span className="h-2 w-2 rounded-full bg-[#E58A32]" aria-hidden="true" />
              Pan-African Construction &amp; Project Management
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              Building Tomorrow.{" "}
              <span className="text-[#E58A32]">Delivering Excellence</span>{" "}
              Today.
            </h1>

            <p className="mt-6 text-base sm:text-xl leading-relaxed text-slate-200 max-w-2xl">
              From residential developments to complex commercial infrastructure,
              Eastern Ridge Builders Construction Company delivers innovative construction solutions
              with precision, integrity and excellence.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#E58A32] px-7 py-4 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#CC7623] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#142B3C]"
              >
                Explore Our Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-sm border border-white/35 bg-[#142B3C]/65 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-[#142B3C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E58A32]"
              >
                Discuss Your Project
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <a
          href="#company-stats"
          aria-label="Scroll to company statistics"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:inline-flex flex-col items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300 hover:text-white transition-colors"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 text-[#E58A32] animate-bounce" aria-hidden="true" />
        </a>
      </section>

      {/* 2. Company Statistics */}
      <section
        id="company-stats"
        aria-label="Company Statistics"
        className="bg-[#142B3C] text-white border-t border-white/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/15">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <p className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#E58A32] tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-2 font-heading text-sm sm:text-base font-bold text-white">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-slate-300">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Us Preview */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#E2E6EA] shadow-md bg-[#142B3C]">
                <Image
                  src="/images/about-engineering.jpg"
                  alt="Eastern Ridge Builders engineering and project leadership reviewing construction plans"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#142B3C] text-white p-6 rounded-sm shadow-xl border-l-4 border-[#E58A32] max-w-xs">
                <p className="font-heading text-sm font-bold uppercase tracking-wider text-[#E58A32]">
                  Port Harcourt Headquarters
                </p>
                <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                  Delivering stage-gated engineering governance, sustainable
                  structures, and accountable delivery across the continent.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="About Eastern Ridge Builders"
                title="Engineering Discipline Meets Accountable Delivery"
                description="Headquartered in Port Harcourt, Eastern Ridge Builders Construction Company partners with developers, institutional investors, and public authorities to construct high-performing buildings and resilient urban infrastructure across Africa."
              />

              <p className="mt-5 text-base leading-relaxed text-[#252B30]/80">
                Every commission is anchored by three commitments: uncompromising
                build quality, measurable low-carbon construction practices, and
                transparent programme and budget control from early feasibility
                through final handover.
              </p>

              <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm font-medium text-[#142B3C]">
                {[
                  "ISO 9001 & 14001 Aligned Delivery",
                  "Low-Carbon & EDGE Focus",
                  "Open-Book Cost Transparency",
                  "Chartered Engineering Oversight",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-[#E58A32] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 rounded-sm bg-[#142B3C] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D1E2B]"
                >
                  Learn About Our Company
                  <ArrowRight className="h-4 w-4 text-[#E58A32]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Services */}
      <section className="py-20 sm:py-24 bg-[#F5F6F7] border-y border-[#E2E6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeader
              eyebrow="Our Services"
              title="Integrated Construction & Consultancy Capabilities"
              description="Six multidisciplinary divisions working under one cohesive governance framework across Africa's fastest-growing cities."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B3C] hover:text-[#E58A32] transition-colors shrink-0"
            >
              Explore All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Projects */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeader
              eyebrow="Featured Portfolio"
              badge="Selected Projects"
              title="Selected Works Across Africa"
              description="Explore our portfolio of residential, commercial, and mixed-use developments across Eastern Ridge Builders' technical range."
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-sm border border-[#142B3C] px-5 py-3 text-sm font-semibold text-[#142B3C] transition-colors hover:bg-[#142B3C] hover:text-white shrink-0"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} showDescription />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us? */}
      <section className="py-20 sm:py-24 bg-[#142B3C] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why Eastern Ridge Builders"
            title="Built on Certainty, Safety & Technical Precision"
            description="Institutional clients and private developers choose Eastern Ridge Builders for predictable outcomes and rigorous site governance."
            theme="dark"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item) => {
              const IconComponent = WHY_ICONS[item.icon];
              return (
                <div
                  key={item.title}
                  className="rounded-sm border border-white/10 bg-[#0D1E2B]/70 p-7 transition-colors hover:border-[#E58A32]/60"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#E58A32]/15 text-[#E58A32] border border-[#E58A32]/30">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Our Process */}
      <section className="py-20 sm:py-24 bg-[#F5F6F7] bg-architectural-grid border-b border-[#E2E6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Process"
            title="Five-Stage Delivery Methodology"
            description="A structured stage-gate workflow keeping design, commercial control, site safety, and commissioning seamlessly aligned."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="relative flex flex-col justify-between rounded-sm border border-[#E2E6EA] bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-heading text-2xl font-extrabold text-[#E58A32]">
                      {stage.step}
                    </span>
                    <span className="h-px flex-1 ml-3 bg-[#E2E6EA]" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#142B3C]">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#252B30]/75">
                    {stage.summary}
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-[#E2E6EA]">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#252B30]/55">
                    Key Output
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-[#142B3C]">
                    {stage.deliverable}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Client Perspectives"
            badge="Client Feedback"
            title="Trusted by Project Stakeholders"
            description="Client testimonials reflecting the experience across residential, commercial, and heritage schemes."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="flex flex-col justify-between rounded-sm border border-[#E2E6EA] bg-[#F5F6F7] p-7"
              >
                <div>
                  <Quote
                    className="h-8 w-8 text-[#E58A32]/75 mb-4"
                    aria-hidden="true"
                  />
                  <p className="text-sm sm:text-base leading-relaxed text-[#252B30]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 pt-5 border-t border-[#E2E6EA]">
                  <p className="font-heading text-sm font-bold text-[#142B3C]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#252B30]/75 mt-0.5">{item.role}</p>
                  <p className="text-xs font-medium text-[#252B30]/65">
                    {item.organisation}
                  </p>
                  <p className="mt-2 inline-block text-[11px] font-semibold uppercase tracking-wider text-[#E58A32]">
                    Ref: {item.projectRef}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Call to Action */}
      <CtaBanner />
    </>
  );
}
