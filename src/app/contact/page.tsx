import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Clock, Navigation, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactFormClient } from "@/components/ContactFormClient";
import { COMPANY_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Eastern Ridge Builders Construction Company in Port Harcourt to discuss residential, commercial, infrastructure, refurbishment, or project management requirements across Africa.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Discuss Your Next Construction Programme"
        description="Connect with our Port Harcourt pre-construction and project management team for feasibility consultations, tenders, or partnership enquiries across Africa."
        imageSrc="/images/project-central-tower.jpg"
        imageAlt="Iconic Tower rising above the New Administrative Capital in Cairo"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section id="contact-form" className="py-16 sm:py-20 bg-[#F5F6F7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Info + Embedded Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-sm bg-[#142B3C] text-white p-7 sm:p-8 border-t-4 border-[#E58A32] space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
                    Port Harcourt Headquarters
                  </span>
                  <h2 className="mt-1.5 font-heading text-2xl font-bold">
                    Corporate Office Details
                  </h2>
                </div>

                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <MapPin
                      className="h-5 w-5 text-[#E58A32] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Address
                      </span>
                      <span className="mt-0.5 block text-slate-100">
                        {COMPANY_INFO.addressLine1}
                        <br />
                        {COMPANY_INFO.addressLine2}
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Mail
                      className="h-5 w-5 text-[#E58A32] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        General Enquiries
                      </span>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="mt-0.5 block text-slate-100 font-medium break-all hover:text-[#E58A32] transition-colors"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      <span className="mt-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Customer Support
                      </span>
                      <a
                        href={`mailto:${COMPANY_INFO.supportEmail}`}
                        className="mt-0.5 block text-slate-100 font-medium break-all hover:text-[#E58A32] transition-colors"
                      >
                        {COMPANY_INFO.supportEmail}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <MessageCircle
                      className="h-5 w-5 text-[#E58A32] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        WhatsApp Support
                      </span>
                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-slate-100 font-medium hover:text-[#E58A32] transition-colors"
                      >
                        {COMPANY_INFO.whatsappNumber}
                      </a>
                      <span className="mt-1 block text-xs text-slate-400">
                        Fastest response during business hours
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Clock
                      className="h-5 w-5 text-[#E58A32] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="w-full">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Business Hours
                      </span>
                      <dl className="space-y-1 text-xs sm:text-sm text-slate-200">
                        {COMPANY_INFO.businessHours.map((row) => (
                          <div
                            key={row.days}
                            className="flex justify-between gap-4"
                          >
                            <dt className="text-slate-300">{row.days}</dt>
                            <dd className="font-medium text-white">
                              {row.hours}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Embedded Map */}
              <div
                aria-label="Map showing Trans Amadi, Port Harcourt"
                className="overflow-hidden rounded-sm border border-[#E2E6EA] bg-white shadow-sm"
              >
                <div className="relative h-64 w-full bg-[#142B3C] overflow-hidden">
                  {/* Architectural SVG Port Harcourt schematic map */}
                  <svg
                    viewBox="0 0 600 320"
                    className="h-full w-full"
                    role="img"
                    aria-label="Street grid map of Trans Amadi, Port Harcourt"
                  >
                    <rect width="600" height="320" fill="#183246" />
                    {/* Subtle street grid */}
                    <g stroke="#294A63" strokeWidth="1.5">
                      <line x1="0" y1="60" x2="600" y2="60" />
                      <line x1="0" y1="130" x2="600" y2="130" />
                      <line x1="0" y1="200" x2="600" y2="200" />
                      <line x1="80" y1="0" x2="80" y2="320" />
                      <line x1="190" y1="0" x2="190" y2="320" />
                      <line x1="310" y1="0" x2="310" y2="320" />
                      <line x1="430" y1="0" x2="430" y2="320" />
                      <line x1="530" y1="0" x2="530" y2="320" />
                    </g>
                    {/* Major arterials */}
                    <g stroke="#3B617E" strokeWidth="5" strokeLinecap="round">
                      <line x1="270" y1="0" x2="335" y2="320" />
                      <line x1="0" y1="155" x2="600" y2="115" />
                    </g>
                    {/* Woji Creek curve at bottom */}
                    <path
                      d="M0,285 Q180,255 340,280 T600,265 L600,320 L0,320 Z"
                      fill="#0D1E2B"
                    />
                    <text
                      x="430"
                      y="302"
                      fill="#6B8BA4"
                      fontSize="11"
                      fontFamily="sans-serif"
                      letterSpacing="3"
                    >
                      WOJI CREEK
                    </text>
                    {/* Station markers */}
                    <circle cx="240" cy="85" r="5" fill="#94A3B8" />
                    <text
                      x="252"
                      y="89"
                      fill="#CBD5E1"
                      fontSize="11"
                      fontFamily="sans-serif"
                    >
                      Trans Amadi
                    </text>
                    <circle cx="170" cy="185" r="5" fill="#94A3B8" />
                    <text
                      x="182"
                      y="189"
                      fill="#CBD5E1"
                      fontSize="11"
                      fontFamily="sans-serif"
                    >
                      Port Harcourt CBD
                    </text>
                    {/* Eastern Ridge Builders pin */}
                    <circle
                      cx="303"
                      cy="134"
                      r="22"
                      fill="#E58A32"
                      fillOpacity="0.22"
                    />
                    <circle cx="303" cy="134" r="9" fill="#E58A32" />
                    <circle cx="303" cy="134" r="3.5" fill="#FFFFFF" />
                    <rect
                      x="320"
                      y="112"
                      width="178"
                      height="40"
                      rx="3"
                      fill="#0D1E2B"
                      fillOpacity="0.92"
                      stroke="#E58A32"
                      strokeWidth="1"
                    />
                    <text
                      x="332"
                      y="130"
                      fill="#FFFFFF"
                      fontSize="12"
                      fontWeight="bold"
                      fontFamily="sans-serif"
                    >
                      Eastern Ridge Builders HQ
                    </text>
                    <text
                      x="332"
                      y="144"
                      fill="#E58A32"
                      fontSize="10"
                      fontFamily="sans-serif"
                    >
                      Trans Amadi • Port Harcourt
                    </text>
                  </svg>

                  <span className="absolute top-3 left-3 rounded-sm bg-[#0D1E2B]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-200 border border-white/15">
                    Trans Amadi, Port Harcourt
                  </span>
                </div>

                <div className="p-4 flex items-center justify-between gap-4 text-xs text-[#252B30]/80">
                  <div className="flex items-center gap-2">
                    <Navigation
                      className="h-4 w-4 text-[#E58A32]"
                      aria-hidden="true"
                    />
                    <span>5 mins from Trans Amadi bus stop</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#252B30]/60 whitespace-nowrap shrink-0">
                    4.8156° N, 7.0498° E
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-sm border border-[#E2E6EA] bg-white p-10 text-sm text-[#252B30]/70">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
