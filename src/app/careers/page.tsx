import type { Metadata } from "next";
import { Users, Laptop, Award, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { CareersVacancyClient } from "@/components/CareersVacancyClient";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career and internship opportunities at Eastern Ridge Builders Construction Company, including our Remote Project Management Intern placement.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers &amp; Talent"
        title="Build Your Future with Eastern Ridge Builders"
        description="We cultivate methodical planners, chartered engineers, and emerging project management talent committed to delivering enduring urban infrastructure."
        imageSrc="/images/service-management.jpg"
        imageAlt="Eastern Ridge Builders project management team planning construction schedules"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      {/* Culture Highlights */}
      <section className="py-16 bg-[#F5F6F7] border-b border-[#E2E6EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Award,
                title: "Structured Mentorship",
                text: "Direct guidance from experienced project managers across programme planning, risk tracking, and stakeholder reporting.",
              },
              {
                icon: Laptop,
                title: "Modern Digital Workflows",
                text: "Hands-on collaboration using structured schedules, spreadsheets, issue boards, and federated project documentation.",
              },
              {
                icon: Users,
                title: "Inclusive Engineering Culture",
                text: "Supportive, transparent teams built around clear communication, shared accountability, and continuous professional growth.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-sm border border-[#E2E6EA] bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#142B3C] text-[#E58A32]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-heading text-lg font-bold text-[#142B3C]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#252B30]/80">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Vacancies */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Current Opportunities"
            badge="Open Role"
            title="Open Positions"
            description="Review our current placement opportunity below and complete the interactive application form."
          />

          <div className="mt-6 mb-10 flex items-start gap-3 rounded-sm border border-[#E2E6EA] bg-[#F5F6F7] p-4 text-xs sm:text-sm text-[#252B30]/80">
            <Info
              className="h-4 w-4 text-[#E58A32] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p>
              <strong className="text-[#142B3C]">Current Opening:</strong> We
              are recruiting for the role below. Applications are reviewed on a
              rolling basis.
            </p>
          </div>

          <CareersVacancyClient />
        </div>
      </section>
    </>
  );
}
