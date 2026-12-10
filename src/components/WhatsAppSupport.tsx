import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";

export function WhatsAppSupport() {
  const telHref = COMPANY_INFO.whatsappUrl;

  return (
    <a
      href={telHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${COMPANY_INFO.shortName} customer support on WhatsApp (${COMPANY_INFO.whatsappNumber})`}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-3.5 py-3 text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] ring-1 ring-black/10 transition-transform duration-200 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#25D366] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden sm:block text-left leading-tight">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85">
          Customer Support
        </span>
        <span className="block text-sm font-bold">WhatsApp Us</span>
      </span>
    </a>
  );
}
