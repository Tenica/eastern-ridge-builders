import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppSupport } from "@/components/WhatsAppSupport";
import { COMPANY_INFO } from "@/lib/data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${COMPANY_INFO.name} | ${COMPANY_INFO.tagline}`,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description:
    "Eastern Ridge Builders Construction Company is a Port Harcourt-based corporate construction and project management firm specialising in residential, commercial, renovation, infrastructure, and engineering delivery across Africa.",
  keywords: [
    "Eastern Ridge Builders Construction",
    "Port Harcourt construction company",
    "African construction",
    "commercial construction Nigeria",
    "construction project management",
    "residential development",
    "infrastructure engineering",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-KE"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#252B30]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppSupport />
      </body>
    </html>
  );
}
