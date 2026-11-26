import React from "react";
import type { Metadata } from "next";
import { listPackages, listServices } from "@/lib/store";
import { ModuleLanding } from "@/components/ModuleLanding";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ayurvedic & Wellness",
  description:
    "Preventive Ayurvedic consultations, Prakriti guidance, and holistic wellness programs by Sarwajan VaidyaCare.",
};

export default async function AyurvedicWellnessPage() {
  const [services, packages] = await Promise.all([
    listServices({ moduleType: "AYURVEDIC_WELLNESS" }),
    listPackages(),
  ]);

  return (
    <ModuleLanding
      badgeText="Holistic Care Module"
      title="Ayurvedic & Preventive Wellness"
      subtitle="Grounded in classical Ayurvedic principles—offering Prakriti assessments, Dinacharya lifestyle planning, and preventive care guidance tailored to individuals and families."
      highlights={[
        "Registered BAMS practitioner panel (onboarding)",
        "Prakriti & seasonal lifestyle counselling",
        "Tele-consultation or scheduled home guidance",
        "No unverified claims or miracle-cure promises",
      ]}
      complianceNotice="This module is currently in pre-launch onboarding. BAMS practitioner credentials and final consultation tariffs are undergoing regulatory and licensing verification before full operational launch."
      services={services}
      packages={packages.filter((p) => p.moduleType === "AYURVEDIC_WELLNESS")}
      illustrationSrc="/images/ayurveda-care.svg"
    />
  );
}

