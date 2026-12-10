import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  href?: string;
}

export function BrandLogo({ variant = "dark", href = "/" }: BrandLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-[#142B3C]";
  const subtitleColor =
    variant === "light" ? "text-slate-300" : "text-[#252B30]/75";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E58A32] rounded-sm"
      aria-label="Eastern Ridge Builders Construction Company — Home"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-sm bg-[#142B3C] border border-white/10 shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 20V7.5L11.5 4V20H4Z"
            stroke="#FFFFFF"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 10.5L20 7V20H11.5"
            stroke="#E58A32"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M7 10.5H8.5M7 14H8.5M14.5 13H17M14.5 16.5H17" stroke="#E58A32" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-sm sm:text-lg font-bold tracking-tight whitespace-nowrap ${titleColor}`}
        >
          Eastern Ridge Builders
          <span className="text-[#E58A32]">.</span>
        </span>
        <span
          className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] mt-1 whitespace-nowrap ${subtitleColor}`}
        >
          Construction Company
        </span>
      </span>
    </Link>
  );
}
