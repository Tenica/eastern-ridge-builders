import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProjectsPortfolioClient } from "@/components/ProjectsPortfolioClient";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Projects Portfolio",
  description:
    "Browse Eastern Ridge Builders Construction Company's portfolio of residential, commercial, infrastructure, and heritage refurbishment projects across Africa.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Portfolio"
        title="Engineering &amp; Delivery Range"
        description="Explore our portfolio of residential apartments, Grade-A commercial towers, civic bridges, rail corridors, and adaptive-reuse projects across Africa."
        imageSrc="/images/project-westbridge.jpg"
        imageAlt="Britam Tower rising above the Nairobi office skyline"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsPortfolioClient />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
