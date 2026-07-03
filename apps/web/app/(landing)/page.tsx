import type { Metadata } from "next";
import { DesignerPortfolioLanding } from "@/features/landing/components/designer-portfolio-landing";

export const metadata: Metadata = {
  title: {
    absolute: "张怡璐 — UI/UX Designer Portfolio",
  },
  description:
    "UI/UX designer portfolio for Yilu Zhang, featuring product design work across Kuaishou, China Telecom, and the launched balcony gardening app 种一盆菜.",
  openGraph: {
    title: "张怡璐 — UI/UX Designer Portfolio",
    description:
      "Product design, SaaS UX, motion, research, and shipped mobile app work.",
    url: "/",
  },
  alternates: {
    canonical: "/",
  },
};

export default function LandingPage() {
  return <DesignerPortfolioLanding />;
}
