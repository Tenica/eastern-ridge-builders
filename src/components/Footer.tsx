import Link from "next/link";
import {
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY_INFO, SERVICES } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-[#0D1E2B] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" />
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              {COMPANY_INFO.tagline} Delivering disciplined residential,
              commercial, refurbishment, and civil infrastructure schemes across
              Africa.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white mb-5">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/projects", label: "Projects" },
                { href: "/careers", label: "Careers" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-[#E58A32] transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white mb-5">
              Capabilities
            </h3>
            <ul className="space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-slate-300 hover:text-[#E58A32] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Port Harcourt Office */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white mb-5">
              Port Harcourt Office
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin
                  className="h-4 w-4 text-[#E58A32] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>
                  {COMPANY_INFO.addressLine1}
                  <br />
                  {COMPANY_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle
                  className="h-4 w-4 text-[#E58A32] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E58A32] transition-colors"
                >
                  WhatsApp Support
                  <span className="block text-[13px] text-slate-400">
                    {COMPANY_INFO.whatsappNumber}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  className="h-4 w-4 text-[#E58A32] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="block text-[13px] break-all hover:text-[#E58A32] transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.supportEmail}`}
                    className="block text-[13px] break-all text-slate-400 hover:text-[#E58A32] transition-colors"
                  >
                    {COMPANY_INFO.supportEmail}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="h-4 w-4 text-[#E58A32] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>Mon – Fri: 08:00 – 18:00 WAT</span>
              </li>
            </ul>
            <Link
              href="/contact?intent=quote#contact-form"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E58A32] hover:text-white transition-colors"
            >
              Discuss Your Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#091520]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights
            reserved.
          </p>
          <p>Headquartered in Port Harcourt, Rivers State, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
