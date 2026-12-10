import type { Metadata } from "next";
import Image from "next/image";
import {
  Compass,
  Eye,
  Award,
  CheckCircle2,
  Leaf,
  HardHat,
  FileCheck2,
  UserCheck,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { COMPANY_INFO, LEADERSHIP_TEAM } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Eastern Ridge Builders Construction Company, our Port Harcourt headquarters, mission, core values, leadership team, health & safety standards, and quality assurance framework across Africa.",
};

const MILESTONES = [
  {
    year: "2011",
    title: "Founding in Port Harcourt",
    description:
      "Established as a specialist commercial refurbishment and project management consultancy serving Nigerian property trusts.",
  },
  {
    year: "2015",
    title: "Expansion into Principal Contracting",
    description:
      "Launched dedicated Residential and Commercial Contracting divisions, delivering multi-storey concrete and composite steel developments across West Africa.",
  },
  {
    year: "2019",
    title: "Civil Infrastructure & BIM Integration",
    description:
      "Adopted federated BIM and ISO 19650 workflows across all projects and expanded into urban bridges, rail corridors, and enabling civil infrastructure.",
  },
  {
    year: "2023–Present",
    title: "Net-Zero & Digital Programme Leadership",
    description:
      "Recognised for leadership in low-carbon housing, adaptive reuse of industrial heritage, and transparent lifecycle cost governance across Africa.",
  },
];

const CORE_VALUES = [
  {
    title: "Engineering Integrity",
    description:
      "We never compromise structural safety, regulatory compliance, or specification quality for short-term commercial convenience.",
  },
  {
    title: "Radical Transparency",
    description:
      "Clients receive unvarnished programme forecasts, open-book commercial reporting, and early risk visibility.",
  },
  {
    title: "Low-Carbon Stewardship",
    description:
      "We actively specify lower-embodied-carbon materials, retain heritage frames wherever viable, and minimise site waste.",
  },
  {
    title: "Collaborative Respect",
    description:
      "Long-term partnerships with architects, engineers, specialist trades, and neighbouring communities drive superior outcomes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Eastern Ridge Builders"
        title="Precision Engineering. Accountable Governance."
        description="Headquartered in Port Harcourt, Eastern Ridge Builders Construction Company combines multidisciplinary contracting expertise with transparent project management across residential, commercial, and infrastructure developments in Africa."
        imageSrc="/images/about-engineering.jpg"
        imageAlt="Eastern Ridge Builders structural engineering team inspecting project blueprints"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                eyebrow="Company Overview"
                badge="Company Profile"
                title="Built to Deliver Complex Urban Schemes with Certainty"
              />
              <p className="text-base leading-relaxed text-[#252B30]/85">
                {COMPANY_INFO.name} operates across Nigeria, West Africa, and
                selected pan-African markets, uniting pre-construction engineering,
                principal contracting, and client-side project management under one
                disciplined leadership structure.
              </p>
              <p className="text-base leading-relaxed text-[#252B30]/85">
                Whether delivering high-density urban apartments, Grade-A
                commercial towers, or sensitive adaptive-reuse projects, our
                teams pair practical site buildability with rigorous digital
                controls—protecting programme certainty, capital budgets, and
                architectural craft.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#E2E6EA] shadow-md bg-[#142B3C]">
                <Image
                  src="/images/service-management.jpg"
                  alt="Eastern Ridge Builders project leadership collaborating in modern engineering office"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20 bg-[#F5F6F7] border-y border-[#E2E6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Heritage"
            badge="Our Journey"
            title="15+ Years of Measured Growth"
            description="Key milestones tracing Eastern Ridge Builders' evolution from a boutique Port Harcourt project consultancy into a full-spectrum pan-African construction group."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MILESTONES.map((m) => (
              <div
                key={m.year}
                className="rounded-sm border border-[#E2E6EA] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block font-heading text-2xl font-extrabold text-[#E58A32]">
                    {m.year}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#142B3C]">
                    {m.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#252B30]/80">
                    {m.description}
                  </p>
                </div>
                <div className="mt-5 h-1 w-12 bg-[#142B3C]/15" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision + Core Values */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-sm bg-[#142B3C] text-white p-8 sm:p-10 border-t-4 border-[#E58A32]">
              <div className="flex items-center gap-3 mb-4">
                <Compass className="h-6 w-6 text-[#E58A32]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
                  Our Mission
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold">
                Delivering Safe, Sustainable &amp; Predictable Built Environments
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                To plan, engineer, and construct residential, commercial, and
                civic spaces that elevate urban communities—achieving
                measurable environmental reductions and complete commercial
                clarity for every stakeholder.
              </p>
            </div>

            <div className="rounded-sm bg-[#252B30] text-white p-8 sm:p-10 border-t-4 border-white/40">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="h-6 w-6 text-[#E58A32]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
                  Our Vision
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold">
                Setting the Benchmark for Modern African Construction Governance
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                To be Africa&rsquo;s most trusted mid-tier construction and
                programme delivery partner—recognised for digital precision,
                circular building practices, and zero-harm site culture.
              </p>
            </div>
          </div>

          <div className="mt-16">
            <SectionHeader
              eyebrow="Core Values"
              title="The Principles Guiding Every Site & Boardroom"
            />
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_VALUES.map((val, idx) => (
                <div
                  key={val.title}
                  className="rounded-sm border border-[#E2E6EA] bg-[#F5F6F7] p-6"
                >
                  <span className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#E58A32]">
                    Value 0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#142B3C]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#252B30]/80">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-[#F5F6F7] border-y border-[#E2E6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Leadership"
            badge="Leadership Team"
            title="Experienced Multidisciplinary Governance"
            description="Executive profiles representing the engineering, commercial, and HSE disciplines guiding Eastern Ridge Builders."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERSHIP_TEAM.map((member) => (
              <article
                key={member.name}
                className="rounded-sm border border-[#E2E6EA] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#142B3C] text-white mb-5">
                    <UserCheck className="h-5 w-5 text-[#E58A32]" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#142B3C]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#E58A32] mt-1">
                    {member.role}
                  </p>
                  <p className="text-[11px] font-medium text-[#252B30]/60 mt-1">
                    {member.credentials}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#252B30]/80">
                    {member.bio}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E2E6EA]">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#252B30]/55">
                    Remit
                  </span>
                  <span className="text-xs font-semibold text-[#142B3C]">
                    {member.focus}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Health, Safety, Environmental & Quality Assurance */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#E2E6EA] shadow-md bg-[#142B3C]">
                <Image
                  src="/images/safety-engineering.jpg"
                  alt="Site engineer wearing hard hat conducting structural safety inspection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <SectionHeader
                eyebrow="HSE & Quality Standards"
                title="Zero-Harm Safety & Audited Quality Assurance"
                description="Every Eastern Ridge Builders site operates under strict Nigerian safety legislation and CORBON principal-contractor governance, digital inspection plans, and environmental stewardship."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-sm border border-[#E2E6EA] bg-[#F5F6F7] p-6">
                  <div className="flex items-center gap-2.5 text-[#142B3C] font-heading font-bold text-base">
                    <HardHat className="h-5 w-5 text-[#E58A32]" aria-hidden="true" />
                    Health &amp; Safety (ISO 45001 Aligned)
                  </div>
                  <ul className="mt-3.5 space-y-2 text-sm text-[#252B30]/80">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#E58A32] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Daily pre-start briefings and dynamic RAMS sign-offs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#E58A32] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Independent temporary works &amp; lifting audits</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#E58A32] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Mental health first-aider coverage on every live site</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-sm border border-[#E2E6EA] bg-[#F5F6F7] p-6">
                  <div className="flex items-center gap-2.5 text-[#142B3C] font-heading font-bold text-base">
                    <Leaf className="h-5 w-5 text-[#E58A32]" aria-hidden="true" />
                    Environmental Commitment (ISO 14001)
                  </div>
                  <ul className="mt-3.5 space-y-2 text-sm text-[#252B30]/80">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#E58A32] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>95%+ non-hazardous construction waste landfill diversion</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#E58A32] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Low-carbon GGBS concrete &amp; FSC-certified timber sourcing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#E58A32] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Real-time dust, vibration, and acoustic boundary telemetry</span>
                    </li>
                  </ul>
                </div>

                <div className="sm:col-span-2 rounded-sm border border-[#142B3C]/15 bg-[#142B3C] text-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <FileCheck2 className="h-5 w-5 text-[#E58A32]" aria-hidden="true" />
                      <h3 className="font-heading text-base font-bold">
                        Quality Assurance Standards (ISO 9001 &amp; Golden Thread)
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-sm bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-200">
                      <Award className="h-3.5 w-3.5 text-[#E58A32]" aria-hidden="true" />
                      ISO 9001 Framework
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Every trade package follows digitised Inspection &amp; Test
                    Plans (ITPs) with photographic hold-point sign-offs,
                    fire-stopping traceability, and complete digital O&amp;M
                    handover records aligned with the National Building Code of Nigeria, CORBON, and NESREA requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
