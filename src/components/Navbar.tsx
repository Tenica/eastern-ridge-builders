"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY_INFO } from "@/lib/data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E2E6EA]"
          : "bg-white border-b border-[#E2E6EA]"
      }`}
    >
      <div className="bg-[#142B3C] text-slate-200 text-xs py-1.5 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
          <p className="truncate">
            Port Harcourt Headquarters • Building Infrastructure. Managing Possibilities.
          </p>
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-slate-200 font-medium shrink-0 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E58A32]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#E58A32]" aria-hidden="true" />
            WhatsApp Support: {COMPANY_INFO.whatsappNumber}
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          <BrandLogo variant="dark" />

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E58A32] ${
                    active
                      ? "text-[#142B3C] font-semibold"
                      : "text-[#252B30]/80 hover:text-[#142B3C]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-[#E58A32]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact?intent=quote#contact-form"
              className="inline-flex items-center gap-2 rounded-sm bg-[#E58A32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#CC7623] hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142B3C] focus-visible:ring-offset-2"
            >
              Request a Quote
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex lg:hidden items-center justify-center rounded-sm border border-[#E2E6EA] p-2.5 text-[#142B3C] hover:bg-[#F5F6F7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E58A32]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#E2E6EA] bg-white px-4 py-5 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-sm px-3.5 py-3 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#142B3C] text-white"
                      : "text-[#252B30] hover:bg-[#F5F6F7]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="h-2 w-2 rounded-full bg-[#E58A32]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-[#E2E6EA] mt-3">
              <Link
                href="/contact?intent=quote#contact-form"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#E58A32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#CC7623]"
              >
                Request a Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
