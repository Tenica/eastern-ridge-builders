interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  badge?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  badge,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const titleColor = theme === "dark" ? "text-white" : "text-[#142B3C]";
  const descColor =
    theme === "dark" ? "text-slate-300" : "text-[#252B30]/75";

  return (
    <div
      className={`max-w-3xl ${
        isCenter ? "mx-auto text-center" : ""
      }`}
    >
      <div
        className={`flex flex-wrap items-center gap-3 mb-3 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
          <span className="h-[2px] w-6 bg-[#E58A32]" aria-hidden="true" />
          {eyebrow}
        </span>
        {badge && (
          <span
            className={`inline-flex items-center rounded-sm px-2.5 py-0.5 text-[11px] font-medium border ${
              theme === "dark"
                ? "border-white/15 bg-white/5 text-slate-300"
                : "border-[#E2E6EA] bg-[#F5F6F7] text-[#252B30]/75"
            }`}
          >
            {badge}
          </span>
        )}
      </div>
      <h2
        className={`font-heading text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
