import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Eastern Ridge Builders Construction Company's six core capabilities: residential construction, commercial construction, infrastructure development, renovation, project management, and engineering consultancy.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Capabilities"
        title="Integrated Construction, Engineering &amp; Programme Delivery"
        description="Six specialist divisions collaborating seamlessly from early feasibility and value engineering through construction execution and post-handover asset support."
        imageSrc="/images/service-commercial.jpg"
        imageAlt="Modern commercial office facade constructed by Eastern Ridge Builders"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {/* Quick Anchor Navigation */}
      <nav
        aria-label="Service divisions"
        className="sticky top-[104px] z-30 bg-[#F5F6F7]/95 backdrop-blur-md border-b border-[#E2E6EA]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#252B30]/60 shrink-0 mr-2">
              Jump to:
            </span>
            {SERVICES.map((service, idx) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="shrink-0 rounded-sm border border-[#E2E6EA] bg-white px-3 py-1.5 text-xs font-semibold text-[#142B3C] transition-colors hover:border-[#E58A32] hover:text-[#E58A32]"
              >
                0{idx + 1}. {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Six Service Detail Sections */}
      <div className="divide-y divide-[#E2E6EA]">
        {SERVICES.map((service, index) => {
          const isEven = index % 2 === 0;
          const numberLabel = String(index + 1).padStart(2, "0");

          return (
            <section
              key={service.slug}
              id={service.slug}
              className={`scroll-mt-36 py-20 ${
                isEven ? "bg-white" : "bg-[#F5F6F7]"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#E2E6EA] shadow-md bg-[#142B3C]">
                      <Image
                        src={service.heroImage}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                      <span className="absolute top-4 left-4 inline-flex items-center rounded-sm bg-[#142B3C] px-3 py-1.5 text-xs font-bold tracking-[0.16em] text-white">
                        DIVISION {numberLabel}
                      </span>
                    </div>

                    <div className="mt-5 rounded-sm border border-[#E2E6EA] bg-white p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E58A32] mb-2.5 flex items-center gap-2">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        Core Deliverables
                      </p>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#252B30]/85">
                        {service.deliverables.map((del) => (
                          <li key={del} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#142B3C] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
                      <span className="h-[2px] w-6 bg-[#E58A32]" aria-hidden="true" />
                      Service {numberLabel}
                    </span>
                    <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold text-[#142B3C]">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#252B30]/85">
                      {service.description}
                    </p>

                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="rounded-sm border border-[#E2E6EA] bg-white p-6">
                        <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#142B3C]">
                          Key Benefits
                        </h3>
                        <ul className="mt-4 space-y-3 text-sm text-[#252B30]/85">
                          {service.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2.5"
                            >
                              <CheckCircle2
                                className="h-4 w-4 text-[#E58A32] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-sm border border-[#E2E6EA] bg-white p-6">
                        <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#142B3C]">
                          Typical Project Applications
                        </h3>
                        <ul className="mt-4 space-y-3 text-sm text-[#252B30]/85">
                          {service.applications.map((app) => (
                            <li key={app} className="flex items-start gap-2.5">
                              <span
                                className="mt-1.5 h-2 w-2 rounded-xs bg-[#142B3C] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          service.title
                        )}#contact-form`}
                        className="inline-flex items-center gap-2 rounded-sm bg-[#E58A32] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#CC7623]"
                      >
                        Discuss {service.shortTitle} Scope
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 rounded-sm border border-[#142B3C]/25 bg-white px-5 py-3.5 text-sm font-semibold text-[#142B3C] transition-colors hover:border-[#142B3C]"
                      >
                        View Related Projects
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBanner
        headline="Need Tailored Pre-Construction Advice?"
        text="Speak with our commercial and engineering leads about procurement strategy, buildability, or full principal contracting."
        buttonLabel="Request a Consultation"
      />
    </>
  );
}
